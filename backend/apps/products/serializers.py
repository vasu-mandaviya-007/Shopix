from rest_framework import serializers

from .models import (
    Product,
    ProductVariant,
    ProductImage,
    SpecificationGroup,
    SpecificationItem,
    VariantAttributeValue,
    Brand,
    Review,
)


from apps.categories.serializers import CategorySerializer
from django.db.models import Avg


class ImageSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = ProductImage
        fields = "__all__"

    def get_image(self, obj):
        return obj.image.url if obj.image else None


class BrandSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Brand
        fields = ["uid", "name", "slug", "image"]

    def get_image(self, obj):
        return obj.image.url if obj.image else None


class VariantAttributeValueSerializer(serializers.ModelSerializer):
    attribute_name = serializers.CharField(source="attribute.name")

    class Meta:
        model = VariantAttributeValue
        fields = ["uid", "attribute_name", "value"]


class SpecificationItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = SpecificationItem
        fields = "__all__"


class SpecificationGroupSerializer(serializers.ModelSerializer):
    spec_items = SpecificationItemSerializer(many=True)

    class Meta:
        model = SpecificationGroup
        fields = "__all__"


class ProductVariantSerializer(serializers.ModelSerializer):
    images = ImageSerializer(many=True, read_only=True)
    attribute_values = VariantAttributeValueSerializer(many=True, read_only=True)

    class Meta:
        model = ProductVariant
        fields = "__all__"

    def get_price(self, obj):
        return obj.get_price()



class ProductListSerializer(serializers.ModelSerializer):

    product_id = serializers.CharField(source="product.uid", read_only=True)
    product_slug = serializers.CharField(source="product.slug", read_only=True)
    product_name = serializers.CharField(source="product.title", read_only=True)

    brand = serializers.SerializerMethodField()
    primary_category = serializers.SerializerMethodField()

    images = ImageSerializer(many=True, read_only=True)  # Nested images
    attribute_values = VariantAttributeValueSerializer(many=True)
    discount_percent = serializers.ReadOnlyField()

    def get_brand(self, obj):
        return obj.product.brand.name if obj.product.brand else None

    def get_primary_category(self, obj):
        return (
            obj.product.primary_category.name if obj.product.primary_category else None
        )

    class Meta:
        model = ProductVariant
        fields = [
            "uid",
            "product_id",
            "product_slug",
            "product_name",
            "brand",
            "primary_category",
            "images",
            "attribute_values",
            "discount_percent",
            "price",
            "mrp",
            "stock_qty",
            "is_default",
            "created_at",
        ]


class ProductSerializer(serializers.ModelSerializer):
    display_variant = serializers.SerializerMethodField()
    category_path = serializers.SerializerMethodField()
    brand = serializers.StringRelatedField()
    highlights = serializers.SerializerMethodField()
    primary_category = serializers.SerializerMethodField()
    specifications = SpecificationGroupSerializer(many=True, source="spec_groups.all")

    average_rating = serializers.SerializerMethodField()
    total_reviews = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = "__all__"

    # def get_highlights(self, obj):
    #     return list(obj.highlights.order_by('order').values_list('text', flat=True))

    def get_highlights(self, obj):
        return list(
            obj.highlights.order_by('order').values('icon', 'spec_label', 'benefit_text')
        )

    def get_average_rating(self, obj):
        avg = obj.reviews.aggregate(Avg("rating"))["rating__avg"]
        return round(avg, 1) if avg else 0

    def get_total_reviews(self, obj):
        return obj.reviews.count()

    def get_primary_category(self, obj):
        return obj.primary_category.name if obj.primary_category else None

    def get_category_path(self, obj):
        path = []
        category = obj.primary_category

        while category:
            path.insert(0, category)
            category = category.parent

        return CategorySerializer(path, many=True).data

    def get_display_variant(self, obj):
        variants = obj.variants.all()

        display_variant = None
        for v in variants:
            if v.is_default:
                display_variant = v
                break

        if not display_variant and variants:
            display_variant = variants[0]

        if display_variant:
            return ProductVariantSerializer(display_variant, context=self.context).data
        return None


class ReviewSerializer(serializers.ModelSerializer):
    user_name = serializers.SerializerMethodField()
    user_profile_pic = serializers.SerializerMethodField()

    class Meta:
        model = Review
        fields = [
            "id",
            "user_name",
            "user_profile_pic",
            "rating",
            "comment",
            "created_at",
        ]

    def get_user_name(self, obj):
        return f"{obj.user.first_name} {obj.user.last_name}"

    def get_user_profile_pic(self, obj):
        if hasattr(obj.user.profile, "profile_pic") and obj.user.profile.profile_pic:
            return obj.user.profile.profile_pic.url
        return None
