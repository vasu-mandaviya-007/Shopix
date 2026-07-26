# from rest_framework import serializers
# from apps.orders.models import Address, Order, OrderItem, OrderStatusHistory, OrderCancellation, OrderReturn, Refund
# from apps.products.serializers import VariantAttributeValueSerializer


# class AddressSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Address
#         fields = "__all__"
#         read_only_fields = ["user"]


# class OrderItemSerializer(serializers.ModelSerializer):

#     product_name = serializers.SerializerMethodField()
#     product_slug = serializers.SerializerMethodField()
#     product_id = serializers.SerializerMethodField()
#     product_image = serializers.SerializerMethodField()
#     attribute_values = serializers.SerializerMethodField()

#     class Meta:
#         model = OrderItem
#         fields = [
#             "uid",
#             "price",
#             "product_id",
#             "product_slug",
#             "quantity",
#             "product_name",
#             "product_image",
#             "original_price",
#             "attribute_values",
#             "total_price",
#         ]

#     def get_product_name(self, obj):
#         return obj.product_name or "Product no longer available"

#     def get_product_slug(self, obj):
#         return obj.product.product.slug if obj.product else None

#     def get_product_id(self, obj):
#         return str(obj.product.uid) if obj.product else None

#     def get_product_image(self, obj):
#         if not obj.product:
#             return ""
#         image = obj.product.images.filter(is_main=True).first() or obj.product.images.first()
#         return image.image.url if image else ""

#     def get_attribute_values(self, obj):
#         if not obj.product:
#             return []
#         return VariantAttributeValueSerializer(obj.product.attribute_values, many=True).data


# class OrderStatusHistorySerializer(serializers.ModelSerializer):
#     class Meta:
#         model = OrderStatusHistory
#         fields = ["status", "changed_at", "note"]


# class OrderCancellationSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = OrderCancellation
#         fields = ["reason", "cancelled_by", "created_at"]


# class OrderReturnSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = OrderReturn
#         fields = [
#             "reason", "return_type", "status", "created_at",
#         ]


# class RefundSerializer(serializers.ModelSerializer):
#     class Meta:
#         model = Refund
#         fields = ["source", "amount", "method", "status", "gateway_refund_id", "created_at", "completed_at"]


# class OrderSerializer(serializers.ModelSerializer):

#     items = OrderItemSerializer(many=True, read_only=True)
#     total_item = serializers.ReadOnlyField()
#     subtotal = serializers.ReadOnlyField()

#     status_history = OrderStatusHistorySerializer(many=True, read_only=True)
#     cancellation = OrderCancellationSerializer(read_only=True)
#     return_request = OrderReturnSerializer(read_only=True)
#     refunds = RefundSerializer(many=True, read_only=True)

#     class Meta:
#         model = Order
#         fields = "__all__"


from datetime import timedelta

from django.utils import timezone
from rest_framework import serializers

from apps.orders.models import (
    Address,
    Order,
    OrderItem,
    OrderStatusHistory,
    OrderCancellation,
    OrderReturn,
    Refund,
)
from apps.orders.constants import CANCELLABLE_STATUSES, RETURN_WINDOW_DAYS
from apps.products.serializers import VariantAttributeValueSerializer


class AddressSerializer(serializers.ModelSerializer):
    class Meta:
        model = Address
        fields = "__all__"
        read_only_fields = ["user"]


class OrderItemSerializer(serializers.ModelSerializer):

    product_name = serializers.SerializerMethodField()
    product_slug = serializers.SerializerMethodField()
    product_id = serializers.SerializerMethodField()
    product_image = serializers.SerializerMethodField()
    attribute_values = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem
        fields = [
            "uid",
            "price",
            "product_id",
            "product_slug",
            "quantity",
            "product_name",
            "product_image",
            "original_price",
            "attribute_values",
            "total_price",
        ]

    def get_product_name(self, obj):
        return obj.product_name or "Product no longer available"

    def get_product_slug(self, obj):
        return obj.product.product.slug if obj.product else None

    def get_product_id(self, obj):
        return str(obj.product.uid) if obj.product else None

    def get_product_image(self, obj):
        if not obj.product:
            return ""
        image = (
            obj.product.images.filter(is_main=True).first()
            or obj.product.images.first()
        )
        return image.image.url if image else ""

    def get_attribute_values(self, obj):
        if not obj.product:
            return []
        return VariantAttributeValueSerializer(
            obj.product.attribute_values, many=True
        ).data


class OrderStatusHistorySerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderStatusHistory
        fields = ["status", "changed_at", "note"]


class OrderCancellationSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderCancellation
        fields = ["reason", "cancelled_by", "created_at"]


class OrderReturnSerializer(serializers.ModelSerializer):
    class Meta:
        model = OrderReturn
        fields = [
            "reason",
            "return_type",
            "status",
            "created_at",
        ]


class RefundSerializer(serializers.ModelSerializer):
    class Meta:
        model = Refund
        fields = [
            "source",
            "amount",
            "method",
            "status",
            "gateway_refund_id",
            "created_at",
            "completed_at",
        ]


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True, read_only=True)
    total_item = serializers.ReadOnlyField()
    subtotal = serializers.ReadOnlyField()

    status_history = OrderStatusHistorySerializer(many=True, read_only=True)
    cancellation = OrderCancellationSerializer(read_only=True)
    return_request = OrderReturnSerializer(read_only=True)
    refunds = RefundSerializer(many=True, read_only=True)

    # NEW: frontend reads these instead of re-implementing the
    # cancel/return eligibility rules itself.
    can_cancel = serializers.SerializerMethodField()
    can_return = serializers.SerializerMethodField()
    return_deadline = serializers.SerializerMethodField()
    return_days_left = serializers.SerializerMethodField()

    class Meta:
        model = Order
        fields = "__all__"

    def get_can_cancel(self, obj):
        return obj.status in CANCELLABLE_STATUSES

    def get_return_deadline(self, obj):
        if not obj.delivered_at:
            return None
        return obj.delivered_at + timedelta(days=RETURN_WINDOW_DAYS)

    def get_can_return(self, obj):
        if obj.status != "Delivered" or not obj.delivered_at:
            return False
        deadline = obj.delivered_at + timedelta(days=RETURN_WINDOW_DAYS)
        return timezone.now() <= deadline

    def get_return_days_left(self, obj):
        """
        Whole days left to return, floored at 0. Handy for showing
        "3 days left to return" in the UI without the frontend doing
        date math itself.
        """
        if obj.status != "Delivered" or not obj.delivered_at:
            return None
        deadline = obj.delivered_at + timedelta(days=RETURN_WINDOW_DAYS)
        remaining = deadline - timezone.now()
        return max(remaining.days, 0)
