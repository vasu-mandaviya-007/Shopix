from django.db import models
from django.utils.text import slugify
from django.forms import CharField
from apps.base.models import BaseModel
from ckeditor.fields import RichTextField
from apps.categories.models import Category
from cloudinary.models import CloudinaryField
from django.core.validators import MaxValueValidator, MinValueValidator
from django.contrib.auth import get_user_model

User = get_user_model()


class Brand(BaseModel):
    name = models.CharField(unique=True, max_length=100)
    slug = models.SlugField(unique=True)
    image = CloudinaryField("image", blank=True, null=True, folder="ecommerce/brands")

    def __str__(self):
        return self.name 


class ProductAttribute(BaseModel):
    name = models.CharField(max_length=100)  # e.g., "Color", "Size", "Storage"

    def __str__(self):
        return self.name


class Product(BaseModel): 

    primary_category = models.ForeignKey(
        Category, related_name="primary_products", on_delete=models.SET_NULL, null=True
    )

    categories = models.ManyToManyField(Category, related_name="products", blank=True )

    title = models.CharField(max_length=255)

    brand = models.ForeignKey(Brand, on_delete=models.SET_NULL, null=True, blank=True)

    description = RichTextField(null=True, blank=True)

    slug = models.SlugField(unique=True, max_length=255)
    is_active = models.BooleanField(default=True)
    timestamp = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title


class ProductVariant(BaseModel):

    product = models.ForeignKey(
        Product, related_name="variants", on_delete=models.CASCADE
    )

    sku = models.CharField(
        max_length=255, 
        unique=True,
        null=True,
        blank=True,
        help_text="Leave this field blank to automatically generate a unique SKU based on the product name and selected attributes upon saving."
    )

    cost_price = models.DecimalField(max_digits=10, decimal_places=2, default=0.00, help_text="Manufacturing/Purchase cost")
    price = models.DecimalField(max_digits=10, decimal_places=2, default=0.0)
    mrp = models.DecimalField(
        max_digits=10, decimal_places=2, default=0.0, blank=True, null=True
    )
    
    stock_qty = models.PositiveIntegerField(default=0)

    is_default = models.BooleanField(default=False)

    discount_percent = models.PositiveBigIntegerField(default=0)

    order = models.PositiveIntegerField(default=0, blank=False, null=False)

    class Meta:
        ordering = ['order']

    @property
    def variant_name(self):
        attributes = [attr.value for attr in self.attribute_values.all()][:2] 
        
        if len(self.attribute_values.all()) > 2:
            attr_string = " / ".join(attributes)
            return f"{self.product.title} ({attr_string}...)"
        elif attributes:
            attr_string = " / ".join(attributes)
            return f"{self.product.title} ({attr_string})"
            
        return self.product.title

    def save(self, *args, **kwargs):

        if self.mrp and self.price > 0 and self.mrp > self.price:
            discount_amount = self.mrp - self.price
            discount_percent = (discount_amount / self.mrp) * 100
            self.discount_percent = round(discount_percent)
        else:
            self.discount_percent = 0

        has_default = ProductVariant.objects.filter( 
            product=self.product, is_default=True
        ).exists()

        if not has_default:
            self.is_default = True
        elif self.is_default:
            ProductVariant.objects.filter(product=self.product).update(is_default=False)

        super().save(*args, **kwargs)
 
    def __str__(self):
        return self.product.title 


# class ProductHighlight(models.Model):
#     product = models.ForeignKey(Product, related_name='highlights', on_delete=models.CASCADE)
#     text = models.CharField(max_length=200)
#     order = models.PositiveIntegerField(default=0, help_text="Lower numbers show first")

#     class Meta:
#         ordering = ['order']

#     def __str__(self):
#         return self.text


# ============================================================
# PATCH for products/models.py -- REPLACES the earlier simple
# ProductHighlight model (text + order) with the structured version.
# ============================================================

HIGHLIGHT_ICON_CHOICES = [
    ('ram', 'RAM / Memory'),
    ('storage', 'Storage'),
    ('processor', 'Processor'),
    ('camera', 'Rear Camera'),
    ('front_camera', 'Front Camera'),
    ('display', 'Display'),
    ('battery', 'Battery'),
    ('generic', 'Generic (checkmark)'),
]


class ProductHighlight(models.Model):
    product = models.ForeignKey(Product, related_name='highlights', on_delete=models.CASCADE)
    icon = models.CharField(max_length=20, choices=HIGHLIGHT_ICON_CHOICES, default='generic')
    # Grey subtitle line, e.g. "256 GB ROM" or "48MP + 12MP Rear Camera"
    spec_label = models.CharField(max_length=200)
    # Bold benefit line, e.g. "Store upto 6000 photos"
    benefit_text = models.CharField(max_length=200)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return self.spec_label


class VariantAttributeValue(BaseModel):
    variant = models.ForeignKey(
        ProductVariant, related_name="attribute_values", on_delete=models.CASCADE
    )
    attribute = models.ForeignKey(
        ProductAttribute, related_name="values", on_delete=models.CASCADE
    )
    value = models.CharField(max_length=255)  # e.g., "Red", "16GB", "XL"

    index = models.PositiveIntegerField(default=0, blank=False, null=False)

    class Meta:
        ordering = ['index']
        unique_together = ("variant", "attribute")

    def __str__(self):
        return f"{self.attribute.name}: {self.value}" 


class ProductImage(models.Model):
    variant = models.ForeignKey(
        ProductVariant, related_name="images", on_delete=models.CASCADE
    )
    image = CloudinaryField("image", blank=True, null=True, folder="ecommerce/products")
    is_main = models.BooleanField(default=False)

    order = models.PositiveIntegerField(default=0, blank=False, null=False)

    class Meta:
        ordering = ['order']

    def __str__(self): 
        return f"Image for {self.variant.sku}"


class SpecificationGroup(models.Model):
    product = models.ForeignKey(
        Product, on_delete=models.CASCADE, related_name="spec_groups"
    )
    name = models.CharField(max_length=100)

    def __str__(self):
        return self.name
 

class SpecificationItem(models.Model):
    group = models.ForeignKey(
        SpecificationGroup, on_delete=models.CASCADE, related_name="spec_items"
    )
    name = models.CharField(max_length=100)
    value = models.CharField(max_length=5000)

    def __str__(self):
        return f"{self.name}: {self.value}"


class Review(models.Model):
    product = models.ForeignKey(Product, on_delete=models.CASCADE, related_name='reviews')
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    RATING_CHOICES = [
        (1, '1 - Poor'),
        (2, '2 - Fair'),
        (3, '3 - Good'),
        (4, '4 - Very Good'),
        (5, '5 - Excellent'),
    ]

    rating = models.IntegerField(
        choices=RATING_CHOICES,
        default=5,
        validators=[
            MinValueValidator(1),
            MaxValueValidator(5)
        ]
    )
    comment = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)

    class Meta:
        unique_together = ('product', 'user') 

    def __str__(self):
        return f"{self.user.first_name} - {self.product.title} - {self.rating} Stars"