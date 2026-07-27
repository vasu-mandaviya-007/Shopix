from django.shortcuts import get_object_or_404
from django.db.models import Count, Q, Avg


from django.views.decorators.cache import cache_page
from rest_framework.decorators import api_view, permission_classes
from rest_framework.pagination import PageNumberPagination
from rest_framework.permissions import AllowAny
from rest_framework.response import Response
from django.core.paginator import Paginator

from apps.categories.models import Category
from apps.categories.serializers import CategorySerializer
from .models import Product, Brand, Review
from .serializers import (
    ProductVariant,
    ProductSerializer,
    ProductListSerializer,
    BrandSerializer,
    ProductVariantSerializer,
    ReviewSerializer,
)

from .services import get_dynamic_filters, resolve_filter_category, build_category_path, get_all_descendants



@api_view(["GET"])
@cache_page(60 * 60 * 24)  # Cache for 1 days
def get_brands(req):
    brands = Brand.objects.order_by("created_at")
    serializer = BrandSerializer(brands, many=True, context={"request": req}).data

    return Response({"brands": serializer})


@api_view(["GET"])
@cache_page(60 * 60)  # Cache for 1 hour
def get_banner_data(request):

    try:

        automated_banners = []

        top_categories = Category.objects.all()

        for index, category in enumerate(top_categories):

            if len(automated_banners) >= 5:
                break

            top_product = (
                ProductVariant.objects.filter(
                    product__primary_category=category, price__isnull=False
                )
                .order_by("-price")
                .first()
            )

            if not top_product:
                top_product = ProductVariant.objects.filter(
                    product__primary_category=category
                ).first()

            if top_product: 

                discount_percent = 0

                if top_product.price and top_product.mrp:
                    discount_percent = int(
                        ((top_product.mrp - top_product.price) / top_product.mrp) * 100
                    )

                if discount_percent > 0:
                    banner_title = f"Up to {discount_percent}% Off on {category.name}"
                    banner_tag = "Trending Deal"
                else:
                    banner_title = f"Premium {category.name} Collection"
                    banner_tag = "New Arrival"

                first_image = top_product.images.first()
                banner_data = {
                    "id": f"auto_banner_{category.uid}",
                    "tag": banner_tag,
                    "category": category.name,
                    "title": banner_title,
                    "subtitle": f"Featuring {top_product.product.title}. Upgrade your lifestyle today.",
                    "product_image": request.build_absolute_uri(first_image.image.url) if first_image and first_image.image else None,
                    "price": top_product.price or top_product.mrp,
                    "mrp": top_product.price,
                    "cta_link": f"/products/{category.slug}",
                }
                automated_banners.append(banner_data)

        return Response({"banners": automated_banners})

    except Exception as e:
        return Response({"error": f"Failed to Fatch Banner {e}"}, status=500)


@api_view(["GET"])
@cache_page(60 * 60)  # Cache for 1 hour
def get_deals_of_the_day(request):

    deals = (
        ProductVariant.objects.select_related("product")
        .prefetch_related("images")
        .filter(stock_qty__gt=0, discount_percent__gt=0)
        .order_by("product__primary_category", "-discount_percent")
        .distinct("product__primary_category")[:10]
    )

    deals_data = ProductListSerializer(
        deals, many=True, context={"request": request}
    ).data

    return Response({"deals_of_the_day": deals_data})


@api_view(["GET"])
@cache_page(60 * 15)  # Cache for 15 minutes
def get_homepage_data(request):

    trending_products = (
        ProductVariant.objects.select_related("product", "product__primary_category")
        .prefetch_related("images")
        .filter(stock_qty__gt=0)
        .order_by("product", "price")
        .distinct("product")[:11]
    )

    paginator = PageNumberPagination()

    paginator.page_size = 4

    result_page = paginator.paginate_queryset(trending_products, request)

    trending_data = ProductListSerializer(
        result_page, many=True, context={"request": request}
    )

    return Response(
        {"trending_products": paginator.get_paginated_response(trending_data.data).data}
    )


@api_view(["GET"])
def get_related_products(request, slug):
    try:
        current_product = Product.objects.get(slug=slug)

        categories = current_product.categories.all()

        related_products = (
            ProductVariant.objects.filter(
                product__primary_category__in=categories,
                stock_qty__gt=0,
            )
            .exclude(product__uid=current_product.uid)
            .distinct()
            .order_by("?")[:4]
        )

        serializer = ProductListSerializer(
            related_products, many=True, context={"request": request}
        )

        return Response(serializer.data)

    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)


@api_view(["GET"])
# @cache_page(60 * 60)  # 1 hour cache
def get_product_detail(request, slug):

    product = get_object_or_404(Product, slug=slug)

    variants = product.variants.filter(stock_qty__gt=0)

    category_path = []
    if product.primary_category:
        path = build_category_path(product.primary_category)
        category_path = CategorySerializer(path, many=True).data

    context = {
        "product": ProductSerializer(product, context={"request": request}).data,
        "category_path": category_path,
        "variants": ProductVariantSerializer(
            variants, many=True, context={"request": request}
        ).data,
    }

    return Response(context)




class ProductPagination(PageNumberPagination):
    page_size = 8
    page_size_query_param = "page_size"
    max_page_size = 50



# @api_view(["GET"])
# @cache_page(60 * 15)
# def get_product_listing(request, slug=None):

#     print(slug)

#     if not slug or slug == "all":
#         current_category = None
#         category_name = "All Products"
#         child_cat = Category.objects.filter(parent__isnull=True)
#         categories_to_fetch = Category.objects.all()

#     else:
#         try:
#             current_category = Category.objects.get(slug=slug)
#         except Category.DoesNotExist:
#             return Response({"error": "Category not found"}, status=404)

#         category_name = current_category.name
#         child_cat = current_category.children.all()
#         categories_to_fetch = [current_category] + get_all_descendants(current_category)

#     products = (
#         ProductVariant.objects.select_related("product", "product__primary_category")
#         .prefetch_related("images")
#         .filter(product__primary_category__in=categories_to_fetch)
#         # .filter(stock_qty__gt=0, product__primary_category__in=categories_to_fetch)
#     )

#     search_query = request.GET.get("q", "").strip()

#     if search_query:
#         products = products.filter(
#             Q(product__title__icontains=search_query)
#             | Q(product__primary_category__name__icontains=search_query)
#             | Q(product__brand__name__icontains=search_query)
#             | Q(product__spec_groups__spec_items__value__icontains=search_query)
#             | Q(product__description__icontains=search_query)
#         ).distinct()

#     base_products = Product.objects.filter(categories__in=categories_to_fetch).distinct()


#     filter_category = current_category
#     if not filter_category and search_query:
#         dominant = (
#             products.values("product__primary_category")
#             .annotate(cat_count=Count("uid"))
#             .order_by("-cat_count")
#             .first()
#         )
#         if dominant and dominant["product__primary_category"]:
#             filter_category = Category.objects.filter(
#                 pk=dominant["product__primary_category"]
#             ).first()

#     # resolved_category = resolve_filter_category(filter_category) if filter_category else None
#     # dynamic_filters = get_dynamic_filters(resolved_category, products)

#     if filter_category:
#         resolved_category = resolve_filter_category(filter_category)
#         dynamic_filters = get_dynamic_filters(resolved_category, products)
#     else:
#         dynamic_filters = {}


#     brands = (
#         base_products.filter(brand__isnull=False)
#         .values_list("brand__name", flat=True)
#         .distinct()
#     )

#     available_filters = []
#     if brands:
#         available_filters.append({"filterName": "Brand", "options": list(brands)})
#     for key, values in dynamic_filters.items():
#         available_filters.append({"filterName": key, "options": list(values)})

#     # 🔧 FIX: was request.GET.get("Brand") + raw_brands.split(",") -- broke
#     # the moment a brand name itself contained a comma. getlist() reads
#     # repeated ?Brand=X&Brand=Y params natively, no manual splitting needed.
#     brands_selected = request.GET.getlist("Brand")
#     if brands_selected:
#         products = products.filter(product__brand__name__in=brands_selected)

#     ignore_keys = ["brand", "min_price", "max_price", "q", "page", "sort"]

#     # 🔧 FIX: request.GET.items() only ever yields the LAST value for a
#     # repeated key -- and the old code additionally split that single
#     # value on "," which broke for any spec value containing a comma.
#     # request.GET.lists() gives (key, [all values for that key]) pairs
#     # directly, matching the frontend's repeated-param encoding.
#     for key, value_list in request.GET.lists():
#         if key.lower() not in ignore_keys and value_list:
#             products = products.filter(
#                 product__spec_groups__spec_items__name=key,
#                 product__spec_groups__spec_items__value__in=value_list,
#             )

#     sort = request.GET.get("sort")
#     if sort == "price_asc":
#         products = products.order_by("price")
#     elif sort == "price_desc":
#         products = products.order_by("-price")
#     elif sort == "newest":
#         products = products.order_by("-created_at")
#     else:
#         products = products.order_by("price")

#     products = products.distinct()

#     paginator = ProductPagination()
#     paginated_query_set = paginator.paginate_queryset(products, request)

#     serializer = ProductListSerializer(
#         paginated_query_set, many=True, context={"request": request}
#     )

#     breadcrumbs = []
#     if current_category:
#         parent = current_category.parent
#         while parent:
#             breadcrumbs.insert(0, {"name": parent.name, "slug": parent.slug})
#             parent = parent.parent

#     return Response(
#         {
#             "IsParent": False,
#             "message": "Success",
#             "filters": available_filters,
#             "category": CategorySerializer(current_category).data,
#             "category_name": category_name,
#             "sub_category": CategorySerializer(child_cat, many=True).data,
#             "categories_to_fetch": CategorySerializer(categories_to_fetch, many=True).data,
#             "breadcrumbs": breadcrumbs,
#             "products": serializer.data,
#             "pagination": {
#                 "count": paginator.page.paginator.count,
#                 "page_size": paginator.page_size,
#                 "next": paginator.get_next_link(),
#                 "previous": paginator.get_previous_link(),
#                 "current_page": paginator.page.number,
#                 "total_pages": paginator.page.paginator.num_pages,
#                 "has_next": paginator.page.has_next(),
#                 "has_previous": paginator.page.has_previous(),
#             },
#         }
#     )


@api_view(["GET"])
@cache_page(60 * 15)
def get_product_listing(request, slug=None):

    all_categories = list(Category.objects.all())
    by_id = {c.uid: c for c in all_categories}
    children_map = {}
    for c in all_categories:
        children_map.setdefault(c.parent_id, []).append(c)

    if not slug or slug == "all":
        current_category = None
        category_name = "All Products"
        child_cat = [c for c in all_categories if c.parent_id is None]
        categories_to_fetch = all_categories

    else:
        current_category = by_id_by_slug = next(
            (c for c in all_categories if c.slug == slug), None
        )
        if not current_category:
            return Response({"error": "Category not found"}, status=404)

        category_name = current_category.name
        child_cat = children_map.get(current_category.uid, [])
        categories_to_fetch = [current_category] + get_all_descendants(
            current_category, children_map
        )

    products = (
        ProductVariant.objects.select_related("product", "product__primary_category")
        .prefetch_related("images")
        .filter(product__primary_category__in=categories_to_fetch)
    )

    search_query = request.GET.get("q", "").strip()

    if search_query:
        products = products.filter(
            Q(product__title__icontains=search_query)
            | Q(product__primary_category__name__icontains=search_query)
            | Q(product__brand__name__icontains=search_query)
            | Q(product__spec_groups__spec_items__value__icontains=search_query)
            | Q(product__description__icontains=search_query)
        ).distinct()

    base_products = Product.objects.filter(categories__in=categories_to_fetch).distinct()

    filter_category = current_category
    if not filter_category and search_query:
        dominant = (
            products.values("product__primary_category")
            .annotate(cat_count=Count("uid"))
            .order_by("-cat_count")
            .first()
        )
        if dominant and dominant["product__primary_category"]:
            filter_category = by_id.get(dominant["product__primary_category"])

    if filter_category:
        resolved_category = resolve_filter_category(filter_category, by_id)
        dynamic_filters = get_dynamic_filters(resolved_category, products)
    else:
        dynamic_filters = {}


    brands = (
        base_products.filter(brand__isnull=False)
        .values_list("brand__name", flat=True)
        .distinct()
    )

    available_filters = []
    if brands:
        available_filters.append({"filterName": "Brand", "options": list(brands)})
    for key, values in dynamic_filters.items():
        available_filters.append({"filterName": key, "options": list(values)})

    # 🔧 FIX: was request.GET.get("Brand") + raw_brands.split(",") -- broke
    # the moment a brand name itself contained a comma. getlist() reads
    # repeated ?Brand=X&Brand=Y params natively, no manual splitting needed.
    brands_selected = request.GET.getlist("Brand")
    if brands_selected:
        products = products.filter(product__brand__name__in=brands_selected)

    ignore_keys = ["brand", "min_price", "max_price", "q", "page", "sort"]

    # 🔧 FIX: request.GET.items() only ever yields the LAST value for a
    # repeated key -- and the old code additionally split that single
    # value on "," which broke for any spec value containing a comma.
    # request.GET.lists() gives (key, [all values for that key]) pairs
    # directly, matching the frontend's repeated-param encoding.
    for key, value_list in request.GET.lists():
        if key.lower() not in ignore_keys and value_list:
            products = products.filter(
                product__spec_groups__spec_items__name=key,
                product__spec_groups__spec_items__value__in=value_list,
            )

    sort = request.GET.get("sort")
    if sort == "price_asc":
        products = products.order_by("price")
    elif sort == "price_desc":
        products = products.order_by("-price")
    elif sort == "newest":
        products = products.order_by("-created_at")
    else:
        products = products.order_by("price")

    products = products.distinct()

    paginator = ProductPagination()
    paginated_query_set = paginator.paginate_queryset(products, request)

    serializer = ProductListSerializer(
        paginated_query_set, many=True, context={"request": request}
    )

    breadcrumbs = []
    if current_category:
        parent = current_category.parent
        while parent:
            breadcrumbs.insert(0, {"name": parent.name, "slug": parent.slug})
            parent = parent.parent

    return Response(
        {
            "IsParent": False,
            "message": "Success",
            "filters": available_filters,
            "category": CategorySerializer(current_category).data,
            "category_name": category_name,
            "sub_category": CategorySerializer(child_cat, many=True).data,
            "categories_to_fetch": CategorySerializer(categories_to_fetch, many=True).data,
            "breadcrumbs": breadcrumbs,
            "products": serializer.data,
            "pagination": {
                "count": paginator.page.paginator.count,
                "page_size": paginator.page_size,
                "next": paginator.get_next_link(),
                "previous": paginator.get_previous_link(),
                "current_page": paginator.page.number,
                "total_pages": paginator.page.paginator.num_pages,
                "has_next": paginator.page.has_next(),
                "has_previous": paginator.page.has_previous(),
            },
        }
    )



@api_view(["GET", "POST"])
@permission_classes([AllowAny])
def product_reviews( request, product_id):  

    try:
        product = Product.objects.get(uid=product_id)
    except Product.DoesNotExist:
        return Response({"error": "Product not found"}, status=404)

    if request.method == "GET":

        reviews = product.reviews.all()

        sort_by = request.GET.get("sort", "newest")
        if sort_by == "highest":
            reviews = reviews.order_by("-rating", "-created_at")
        elif sort_by == "lowest":
            reviews = reviews.order_by("rating", "-created_at")
        else:
            reviews = reviews.order_by("-created_at")

        avg_rating = reviews.aggregate(Avg("rating"))["rating__avg"] or 0

        distribution = reviews.aggregate(
            star5=Count("id", filter=Q(rating=5)),
            star4=Count("id", filter=Q(rating=4)),
            star3=Count("id", filter=Q(rating=3)),
            star2=Count("id", filter=Q(rating=2)),
            star1=Count("id", filter=Q(rating=1)),  
        )

        paginator = Paginator(reviews, 10)
        page_number = request.GET.get("page", 1)
        page_obj = paginator.get_page(page_number)

        serializer = ReviewSerializer(page_obj, many=True, context={"request": request})

        return Response(
            {
                "reviews": serializer.data,
                "has_next": page_obj.has_next(),
                "distribution": distribution,
                "total_pages": paginator.num_pages,
                "average_rating": round(avg_rating, 1),
                "total_reviews": reviews.count(),
            }
        )

    elif request.method == "POST":
        if not request.user.is_authenticated:
            return Response({"error": "Please login to submit a review"}, status=401)

        rating = request.data.get("rating")
        comment = request.data.get("comment", "")

        if not rating:
            return Response({"error": "Rating is required"}, status=400)

        review, created = Review.objects.update_or_create(
            product=product,
            user=request.user,
            defaults={"rating": rating, "comment": comment},
        )

        return Response({"success": True, "message": "Review submitted successfully!"})




