from django.utils import timezone

from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from rest_framework import status

from apps.cart.models import Cart, Coupon
from apps.cart.serializers import CartSerializer


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def remove_coupon(request):
    try:
        cart = Cart.objects.filter(user=request.user).first()

        if not cart:
            return Response({"error": "Cart Not Found"}, status=404)

        cart.coupon = None
        cart.save()

        return Response(
            {
                "message": "Coupon Removed.",
                "cart": CartSerializer(cart, context={"request": request}).data,
            }
        )

    except Exception as e:
        print(e)
        return Response({"error": "Failed to remove coupon"}, status=500)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def apply_coupon(request):
    try:
        coupon_code = request.data.get("coupon_code")
        cart_id = request.data.get("cart_id")

        if not coupon_code:
            return Response(
                {"success": False, "error": "Please Enter Coupon Code."}, status=200
            )

        if not cart_id:
            return Response({"success": False, "error": "Cart not found"}, status=200)

        try:
            cart = Cart.objects.get(uid=cart_id)
        except Cart.DoesNotExist:
            return Response({"success": False, "error": "Cart not found"}, status=200)

        coupon_obj = Coupon.objects.filter(coupon_code=coupon_code).first()

        if cart.coupon:
            return Response(
                {"success": False, "error": "A Coupon is already applied"},
                status=status.HTTP_200_OK,
            )

        if not coupon_obj:
            return Response(
                {"success": False, "error": "Invalid Coupon Code"},
                status=status.HTTP_200_OK,
            )

        if not coupon_obj.is_active:
            return Response(
                {"success": False, "error": "Coupon Expired"},
                status=status.HTTP_200_OK,
            )

        now = timezone.now()

        if coupon_obj.valid_from and now < coupon_obj.valid_from:
            return Response(
                {"success": False, "error": "Coupon not Active Yet"},
                status=status.HTTP_200_OK,
            )

        if coupon_obj.valid_to and now > coupon_obj.valid_to:
            return Response(
                {"success": False, "error": "This Coupon has Expired"},
                status=status.HTTP_200_OK,
            )

        if coupon_obj.used_by.filter(id=request.user.id).exists():
            return Response(
                {"success": False, "error": "You Already Used This Coupon"},
                status=status.HTTP_200_OK,
            )

        if cart.total_item < coupon_obj.min_quantity:
            return Response(
                {
                    "success": False,
                    "error": f"Minimum {coupon_obj.min_quantity} items required",
                },
                status=status.HTTP_200_OK,
            )

        if cart.subtotal < coupon_obj.min_amount:
            return Response(
                {
                    "success": False,
                    "error": f"Minimum order Amount Should be ₹{coupon_obj.min_amount}",
                },
                status=status.HTTP_200_OK,
            )

        cart.coupon = coupon_obj
        cart.save()

        return Response(
            {
                "success": True,
                "message": "Coupon Applied.",
                "cart": CartSerializer(cart, context={"request": request}).data,
            }
        )

    except Exception as e:
        print(e)
        return Response(
            {"success": False, "error": "Failed to apply coupon"}, status=500
        )
