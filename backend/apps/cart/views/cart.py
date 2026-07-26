
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from django.db import transaction
from django.shortcuts import get_object_or_404
from django.http import Http404

from apps.products.models import ProductVariant
from apps.cart.models import Cart,CartItems
from apps.cart.serializers import CartSerializer

from .services import _get_cart, MAX_QTY_PER_ITEM


@api_view(["GET"])
def get_cart(request):
    try:
        cart = _get_cart(request)

        if not cart:
            return Response({"cart": {"items": [], "total_price": 0}})

        return Response(
            {
                "message": "Cart Items",
                "cart": CartSerializer(cart, context={"request": request}).data,
            }
        )

    except Exception as e:
        print(e)
        return Response(
            {"error": "Failed to fetch cart"},
            status=500,
        )


@api_view(["POST"])
def add_to_cart(request):
    try:
        variant_id = request.data.get("variant_id")

        if not variant_id:
            return Response({"error": "Variant ID is required"}, status=400)

        with transaction.atomic():
            cart = _get_cart(request)

            if not cart:
                cart = Cart.objects.create()

            try:
                variant = ProductVariant.objects.only("uid", "stock_qty").get(
                    uid=variant_id
                )
            except ProductVariant.DoesNotExist:
                return Response({"error": "Product Not Found"}, status=404)

            if variant.stock_qty < 1:
                return Response({"error": "Out Of Stock"}, status=400)

            cart_item, item_created = CartItems.objects.get_or_create(
                cart=cart, variant=variant, defaults={"quantity": 0}
            )

            new_qty = 1 if item_created else cart_item.quantity + 1

            if variant.stock_qty < new_qty:
                return Response({"error": "Out Of Stock"}, status=400)

            if new_qty > MAX_QTY_PER_ITEM:
                return Response(
                    {
                        "error": f"You Can order only {MAX_QTY_PER_ITEM} item(s) of this product"
                    },
                    status=400,
                )

            cart_item.quantity = new_qty
            cart_item.save()

        return Response(
            {
                "message": "Added to cart",
                "cart": CartSerializer(cart, context={"request": request}).data,
            }
        )

    except Exception as e:
        print(e)
        return Response({"error": "Failed To Add"}, status=500)


@api_view(["POST"])
def remove_from_cart(request):
    try:
        variant_id = request.data.get("variant_id")

        if not variant_id:
            return Response({"error": "Variant ID is required"}, status=400)

        cart = _get_cart(request)

        if not cart:
            return Response({"error": "Cart Not Found"}, status=404)

        try:
            variant = ProductVariant.objects.only("uid").get(uid=variant_id)
        except ProductVariant.DoesNotExist:
            return Response({"error": "Variant Not Found"}, status=404)

        try:
            cart_item = CartItems.objects.get(cart=cart, variant=variant)
            cart_item.delete()
        except CartItems.DoesNotExist:
            return Response({"error": "Item Not Found"}, status=404)

        return Response(
            {
                "message": "Removed From Cart",
                "cart": CartSerializer(cart, context={"request": request}).data,
            }
        )

    except Exception as e:
        print(e)
        return Response({"error": "Failed To Remove"}, status=500)


@api_view(["POST"])
def update_quantity(request):
    try:
        action = request.data.get("action", "increase")
        variant_id = request.data.get("variant_id")

        if not variant_id:
            return Response({"error": "Variant ID is required"}, status=400)

        if action not in ("increase", "decrease"):
            return Response({"error": "Invalid action"}, status=400)

        cart = _get_cart(request)

        if not cart:
            return Response({"error": "Cart Not Found"}, status=404)

        variant = get_object_or_404(ProductVariant, uid=variant_id)

        try:
            item = CartItems.objects.get(cart=cart, variant=variant)
        except CartItems.DoesNotExist:
            return Response({"error": "Item Not Found In Cart"}, status=404)

        if action == "increase":
            if (variant.stock_qty - item.quantity) < 1:
                return Response({"error": "Out of Stock"}, status=400)

            if not item.quantity < MAX_QTY_PER_ITEM:
                return Response(
                    {
                        "error": f"You Can order only {MAX_QTY_PER_ITEM} item(s) of this product"
                    },
                    status=400,
                )

            item.quantity += 1
            item.save()

        if action == "decrease":
            if item.quantity <= 1:
                item.delete()
            else:
                item.quantity -= 1
                item.save()

        return Response(
            {
                "message": "Cart Updated",
                "cart": CartSerializer(cart, context={"request": request}).data,
            }
        )

    except Http404:
        return Response({"error": "Product Not Found"}, status=404)
    except Exception as e:
        print(e)
        return Response({"error": "Failed to update quantity"}, status=500)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def merge_cart(request):
    guest_cart_id = request.data.get("cart_id")

    if not guest_cart_id or guest_cart_id == "null":
        return Response({"message": "No Guest Cart to Merge"})

    try:
        with transaction.atomic():
            guest_cart = Cart.objects.filter(uid=guest_cart_id).first()

            if not guest_cart:
                return Response({"message": "Guest Cart Not Found"}, status=404)

            user_cart, _ = Cart.objects.get_or_create(user=request.user)

            if guest_cart.uid == user_cart.uid:
                return Response(
                    {
                        "message": "Already merged",
                        "cart": CartSerializer(
                            user_cart, context={"request": request}
                        ).data,
                    },
                    status=200,
                )

            guest_items = CartItems.objects.filter(cart=guest_cart)

            for item in guest_items:
                existing = user_cart.cart_items.filter(variant=item.variant).first()
                if existing:
                    existing.quantity = min(
                        existing.quantity + item.quantity, MAX_QTY_PER_ITEM
                    )
                    existing.save()
                    item.delete()
                else:
                    item.cart = user_cart
                    item.quantity = min(item.quantity, MAX_QTY_PER_ITEM)
                    item.save()

            guest_cart.delete()

        return Response(
            {
                "message": "Guest Cart Merged",
                "cart": CartSerializer(user_cart, context={"request": request}).data,
            },
            status=200,
        )

    except Exception as e:
        import traceback

        traceback.print_exc()
        return Response({"error": f"Failed to merge: {str(e)}"}, status=500)


@api_view(["GET"])
def clear_cart(request):
    try:
        cart = _get_cart(request)

        if not cart:
            return Response({"error": "Cart Not Found"}, status=404)

        cart.cart_items.all().delete()


        return Response(
            {
                "message": "Cart Cleared",
                "cart": CartSerializer(cart, context={"request": request}).data,
            }
        )
    except Exception as e:
        print(e)
        return Response({"error": "Failed to clear cart"}, status=500)

