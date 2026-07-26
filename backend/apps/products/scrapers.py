import cloudinary.uploader
from .models import (
    ProductImage,
    ProductVariant,
    Product,
    Brand,
    ProductAttribute,
    VariantAttributeValue,
    SpecificationItem,
    SpecificationGroup,
)
from apps.categories.models import Category

from django.utils.text import slugify
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status


import time
import uuid
import re
import random
from selenium import webdriver
from selenium.webdriver.chrome.options import Options
from bs4 import BeautifulSoup


def save_variant_images(variant, image_urls):

    for index, url in enumerate(image_urls):

        try:

            upload_result = cloudinary.uploader.upload(url, folder="ecommerce/products")

            public_id = upload_result["public_id"]

            ProductImage.objects.create(
                variant=variant, image=public_id, is_main=(index == 0)
            )

        except Exception as e:
            print("Image failed:", url, e)


@api_view(["POST"])
def scrape_and_create_variant(request):

    product_id = request.data.get("product_id")
    url = request.data.get("url")

    if not product_id or not url:
        return Response(
            {"error": "product_id and url required"},
            status=status.HTTP_400_BAD_REQUEST,
        )

    product = Product.objects.get(uid=product_id)

    options = Options()
    options.add_argument("--disable-blink-features=AutomationControlled")
    options.add_argument("start-maximized")
    # options.add_experimental_option("excludeSwitches", ["enable-automation"])
    options.add_experimental_option("useAutomationExtension", False)

    driver = webdriver.Chrome(options=options)

    # driver.execute_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")

    # open homepage first
    driver.get("https://www.croma.com/")
    time.sleep(3)

    # open product page
    driver.get(url)
    time.sleep(5)

    # scroll like human
    driver.execute_script("window.scrollTo(0, 600)")
    time.sleep(2)

    # captcha detection
    if "captcha" in driver.page_source.lower():
        input("Solve captcha and press ENTER")

    soup = BeautifulSoup(driver.page_source, "lxml")

    # Scrape Price
    def extract_price(tag):
        if not tag:
            return 0

        text = tag.get_text()

        match = re.search(r"\d+(?:,\d{3})*(?:\.\d+)?", text)

        if match:
            return int(float(match.group().replace(",", "")))

        return 0

    price = extract_price(soup.select_one("#pdp-product-price"))
    mrp = extract_price(soup.select_one("#old-price"))

    # Scrape Attribute
    attributes = {}

    attribute_container = soup.find_all(class_="variant-info-item")

    for a in attribute_container:
        # print(a)
        attr_name = a.find(class_="variant-info-title").text.upper()
        active_value = None

        # loop through options
        for option in a.select(".cp-radio-item"):
            radio = option.find("input")
            label = option.find("label")

            if not label:
                continue

            value_text = label.get_text(strip=True)

            # check active option
            if radio and radio.has_attr("checked"):
                active_value = value_text
                break

        if active_value:
            attributes[attr_name] = active_value

    # Save Images
    fetched_images = soup.select(".swiper-container-vertical .swiper-slide img")

    images = []
    count = 1
    active_image = soup.select(".swiper-container-horizontal .swiper-slide-active img")
    active_image = f"{active_image[0]["src"].split("?")[0]}?tr=w-1000"
    images.append(active_image)
    for image in fetched_images:

        src = image["src"]
        if src:
            if "video_thumbnail" in src or "lazyLoading" in src:
                continue
            else:
                src = f"{src.split("?")[0]}?tr=w-1000"
            images.append(src)

    images = list(dict.fromkeys(images))
    # images = images[:6]

    def run():

        def clean_sku(text):
            text = text.upper()
            text = re.sub(r"[^A-Z0-9]", "", text)
            return text

        def generate_sku(product, attributes: dict):
            base = clean_sku(product.slug or product.title)

            parts = [base]

            # sort for consistency
            for key in sorted(attributes.keys()):
                parts.append(clean_sku(attributes[key]))

            # short unique suffix
            unique = uuid.uuid4().hex[:4].upper()
            parts.append(unique)

            return "-".join(parts)

        variant = ProductVariant.objects.create(
            product=product,
            sku=generate_sku(product, attributes),
            mrp=mrp,
            price=price,
            stock_qty=random.randint(1, 100),
        )

        save_variant_images(variant, images)

        for attr_name, attr_value in attributes.items():

            # Create attribute dynamically
            if "color" in attr_name.lower():
                attr_name = "COLOR"
            attribute, _ = ProductAttribute.objects.get_or_create(name=attr_name)

            # Attach attribute value to variant
            VariantAttributeValue.objects.create(
                variant=variant, attribute=attribute, value=attr_value
            )

    run()

    driver.quit()

    return Response({"Message": "Variant Added"})


@api_view(["POST"])
def scrape_and_create_product(request):

    url = request.data.get("url")
    category_id = request.data.get("category_id")
    brand_id = request.data.get("brand_id")
    categories_ids = request.data.get("categories")

    if not url:
        return Response(
            {"error": "url required"},
            status=status.HTTP_400_BAD_REQUEST,
        )

    options = Options()
    options.add_argument("--disable-blink-features=AutomationControlled")
    options.add_argument("start-maximized")
    # options.add_experimental_option("excludeSwitches", ["enable-automation"])
    options.add_experimental_option("useAutomationExtension", False)

    driver = webdriver.Chrome(options=options)

    # driver.execute_script("Object.defineProperty(navigator, 'webdriver', {get: () => undefined})")

    # open homepage first
    driver.get("https://www.croma.com/")
    time.sleep(3)

    # open product page
    driver.get(url)
    time.sleep(5)

    # scroll like human
    driver.execute_script("window.scrollTo(0, 600)")
    time.sleep(2)

    # captcha detection
    if "captcha" in driver.page_source.lower():
        input("Solve captcha and press ENTER")

    soup = BeautifulSoup(driver.page_source, "lxml")

    def clean_product_name(name: str) -> str:
        # remove anything inside ()
        return re.sub(r"\s*\(.*?\)", "", name).strip()

    raw_name = soup.find(class_="pd-title").text
    product_name = clean_product_name(raw_name)

    # Scrape Price
    def extract_price(tag):
        if not tag:
            return 0

        text = tag.get_text()

        match = re.search(r"\d+(?:,\d{3})*(?:\.\d+)?", text)

        if match:
            return int(float(match.group().replace(",", "")))

        return 0

    price = extract_price(soup.select_one("#pdp-product-price"))
    mrp = extract_price(soup.select_one("#old-price"))

    description_div = soup.select_one("#overview_inner_container")

    if description_div:
        description = description_div.decode_contents()
    else:
        description = ""

    # Scrape Specifications
    specifications = {}

    spec_group = soup.select("#specification_container .cp-specification-info")

    for spec in spec_group:
        group_name = spec.find(class_="title").get_text(strip=True)
        spec_items = {}
        if "Croma" not in group_name:
            for i in spec.find_all(class_="cp-specification-spec-info"):
                spec_key = i.find(class_="cp-specification-spec-title")
                spec_value = i.find(class_="cp-specification-spec-details")

                # ✅ skip empty blocks
                if not spec_key or not spec_value:
                    continue

                spec_items[spec_key.get_text(strip=True)] = spec_value.get_text(
                    strip=True
                )
            if spec_items:
                specifications[group_name] = spec_items

    # Scrape Attribute
    attributes = {}

    attribute_container = soup.find_all(class_="variant-info-item")

    for a in attribute_container:
        attr_name = a.find(class_="variant-info-title").text.upper()
        active_value = None

        # loop through options
        for option in a.select(".cp-radio-item"):
            radio = option.find("input")
            label = option.find("label")

            if not label:
                continue

            value_text = label.get_text(strip=True)

            # check active option
            if radio and radio.has_attr("checked"):
                active_value = value_text
                break

        if active_value:
            attributes[attr_name] = active_value

    # Save Images
    fetched_images = soup.select(".swiper-container-vertical .swiper-slide img")

    images = []
    count = 1
    active_image = soup.select(".swiper-container-horizontal .swiper-slide-active img")
    active_image = f"{active_image[0]["src"].split("?")[0]}?tr=w-1000"
    images.append(active_image)
    for image in fetched_images:

        src = image["src"]
        if src:
            if "video_thumbnail" in src or "lazyLoading" in src:
                continue
            else:
                src = f"{src.split("?")[0]}?tr=w-1000"
            images.append(src)

    images = list(dict.fromkeys(images))
    images = images[:4]

    def run():

        category = Category.objects.get(uid=category_id)
        categories = Category.objects.filter(uid__in=categories_ids)

        if brand_id:
            brand = Brand.objects.get(uid=brand_id)
        else:
            brand = None

        def clean_sku(text):
            text = text.upper()
            text = re.sub(r"[^A-Z0-9]", "", text)
            return text

        def generate_sku(product, attributes: dict):
            base = clean_sku(product.slug or product.title)

            parts = [base]

            # sort for consistency
            for key in sorted(attributes.keys()):
                parts.append(clean_sku(attributes[key]))

            # short unique suffix
            unique = uuid.uuid4().hex[:4].upper()
            parts.append(unique)

            return "-".join(parts)

        product = Product.objects.create(
            title=product_name,
            primary_category=category,
            slug=slugify(f"{product_name}"),
            brand=brand,
            description=description or "Auto generated product description",
            is_active=True,
        )

        for cat in categories:
            product.categories.add(cat)

        for group_name, items in specifications.items():
            group = SpecificationGroup.objects.create(product=product, name=group_name)

            for key, values in items.items():
                SpecificationItem.objects.create(group=group, name=key, value=values)

        variant = ProductVariant.objects.create(
            product=product,
            sku=generate_sku(product, attributes),
            mrp=mrp,
            price=price,
            stock_qty=random.randint(1, 100),
        )

        save_variant_images(variant, images)

        for attr_name, attr_value in attributes.items():

            # Create attribute dynamically
            if "color" in attr_name.lower():
                attr_name = "COLOR"
            attribute, _ = ProductAttribute.objects.get_or_create(name=attr_name)

            # Attach attribute value to variant
            VariantAttributeValue.objects.create(
                variant=variant, attribute=attribute, value=attr_value
            )

    run()

    driver.quit()

    return Response({"Message": "Product Added"})
