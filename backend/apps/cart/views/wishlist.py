from django.db import transaction

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.products.models import ProductVariant
from apps.cart.models import Wishlist, CartItems
from apps.cart.serializers import WishlistSerializer, CartSerializer

from .services import _get_cart, MAX_QTY_PER_ITEM



@api_view(["GET", "POST"])
@permission_classes([IsAuthenticated])
def wishlist_view(request):
    user = request.user

    if request.method == "GET":
        wishlist_items = Wishlist.objects.filter(user=user).order_by("-created_at")
        serializer = WishlistSerializer(
            wishlist_items, many=True, context={"request": request}
        )
        return Response({"success": True, "wishlist": serializer.data})

    elif request.method == "POST":
        variant_id = request.data.get("variant_id")

        if not variant_id:
            return Response(
                {"success": False, "error": "Variant ID is required"}, status=400
            )

        try:
            variant = ProductVariant.objects.get(uid=variant_id)
        except ProductVariant.DoesNotExist:
            return Response(
                {"success": False, "error": "Variant not found"}, status=404
            )

        wishlist_item = Wishlist.objects.filter(user=user, variant=variant).first()

        if wishlist_item:
            wishlist_item.delete()
            return Response(
                {
                    "success": True,
                    "message": "Removed from Wishlist",
                    "is_in_wishlist": False,
                }
            )
        else:
            Wishlist.objects.create(user=user, variant=variant)
            return Response(
                {
                    "success": True,
                    "message": "Added to Wishlist",
                    "is_in_wishlist": True,
                }
            )


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def check_wishlist_status(request, variant_id):
    exists = Wishlist.objects.filter(
        user=request.user, variant__uid=variant_id
    ).exists()
    return Response({"is_in_wishlist": exists})


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def move_to_cart_from_wishlist(request):
    try:
        with transaction.atomic():

            variant_id = request.data.get("variant_id")

            if not variant_id:
                return Response(
                    {"success": False, "error": "Variant ID is required"}, status=400
                )

            cart = _get_cart(request)

            try:
                variant = ProductVariant.objects.only("uid", "stock_qty").get(
                    uid=variant_id
                )
            except ProductVariant.DoesNotExist:
                return Response(
                    {"success": False, "error": "Product Not Found"}, status=404
                )

            if variant.stock_qty < 1:
                return Response({"success": False, "error": "Out Of Stock"}, status=400)

            cart_item, item_created = CartItems.objects.get_or_create(
                cart=cart, variant=variant, defaults={"quantity": 0}
            )

            new_qty = 1 if item_created else cart_item.quantity + 1

            if variant.stock_qty < new_qty:
                return Response({"success": False, "error": "Out Of Stock"}, status=400)

            if new_qty > MAX_QTY_PER_ITEM:
                return Response(
                    {
                        "success": False,
                        "error": f"You Can order only {MAX_QTY_PER_ITEM} item(s) of this product",
                    },
                    status=400,
                )

            cart_item.quantity = new_qty
            cart_item.save()

            wishlist_item = Wishlist.objects.filter(
                user=request.user, variant=variant
            ).first()

            if wishlist_item:
                wishlist_item.delete()
            else:
                return Response(
                    {"success": False, "error": "Wishlist Product Not Found"},
                    status=404,
                )

            return Response(
                {
                    "success": True,
                    "message": "Moved To Cart",
                    "cart": CartSerializer(cart, context={"request": request}).data,
                }
            )

    except Exception as e:
        print(e)
        return Response(
            {"success": False, "error": "Failed to move to cart"}, status=500
        )

