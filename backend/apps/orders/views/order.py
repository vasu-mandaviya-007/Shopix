import stripe
from django.conf import settings
from django.http import JsonResponse, HttpResponse
from django.shortcuts import get_object_or_404
from django.db.models import Q

from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from apps.products.models import ProductVariant
from apps.products.serializers import ProductListSerializer
from apps.orders.models import Order
from apps.orders.serializers import OrderSerializer

from apps.orders.utils import generate_order_invoice_pdf


stripe.api_key = settings.STRIPE_SECRET_KEY



@api_view(["POST"])
@permission_classes([IsAuthenticated])
def get_my_orders(request):
    try:
        orders = (
            Order.objects.filter(
                user=request.user,
            )
            .exclude(status="Pending")
            .order_by("-created_at")
        )
        serializer = OrderSerializer(orders, many=True, context={"request": request})
        return Response(serializer.data, status=200)
    except Exception as e:
        print(e)
        return Response({"error": str(e)}, status=500) 


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def get_order_success_details(request, sid):
    try:
        session = stripe.checkout.Session.retrieve(sid)

        metadata = getattr(session, "metadata", None)
        order_id = getattr(metadata, "order_id", None)

        if not order_id:
            return Response(
                {"success": "false", "error": "Order ID missing in Stripe Session"},
                status=400,
            )

        order = Order.objects.get(uid=order_id, user=request.user)

        return Response({"success": "true", "order": OrderSerializer(order).data})

    except stripe.error.StripeError as e:
        print("Stripe Error : ", e)
        return Response({"error": "Invalid Session ID: " + str(e)}, status=400)
    except Order.DoesNotExist:
        return Response({"error": "Order not found for this session"}, status=404)
    except Exception as e:
        print("Order Error : ", e)
        return Response({"success": "false", "error": str(e)}, status=500)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_order_details(request, order_id):
    try:
        order = Order.objects.get(uid=order_id, user=request.user) 
        return Response({"success": "true", "order": OrderSerializer(order).data})
    except Exception as e:
        print("Order Error : ", e)
        return Response({"success": "false", "error": str(e)}, status=500)


@api_view(["GET"])
@permission_classes([IsAuthenticated])
def download_invoice_pdf(request, order_id):
    order = get_object_or_404(Order.objects.prefetch_related("items"), uid=order_id, user=request.user)
    response = generate_order_invoice_pdf(order) 
    if response is None:
        return HttpResponse(
            "We had some errors generating your PDF.", status=500
        )
    return response



@api_view(["GET"])
@permission_classes([IsAuthenticated])
def get_order_recommended_products(request, order_id):
    """
    Recommends products based on the categories of items in this order,
    excluding products already purchased in it.
 
    GET /api/orders/<order_id>/recommended-products/
    -> { "recommended_products": [ ...ProductListSerializer shape... ] }
    """
    try:
        order = Order.objects.get(uid=order_id)
    except Order.DoesNotExist:
        return Response({"error": "Order not found"}, status=404)
 
    # Only the order's own customer (or staff) can see recommendations for it
    if not request.user.is_staff and order.user_id != request.user.id:
        return Response({"error": "Not allowed"}, status=403)
 
    # product may be null if the purchased variant was later deleted
    # (OrderItem.product is on_delete=SET_NULL)
    ordered_items = (
        order.items
        .select_related("product__product__primary_category")
        .prefetch_related("product__product__categories")
        .exclude(product__isnull=True)
    )
 
    category_ids = set()
    purchased_product_ids = set()
 
    for item in ordered_items:
        variant = item.product
        product = variant.product
        purchased_product_ids.add(product.uid)
 
        if product.primary_category_id:
            category_ids.add(product.primary_category.uid)
        category_ids.update(product.categories.values_list("uid", flat=True))
 
    if not category_ids:
        return Response({"recommended_products": []})
 
    recommended = ( 
        ProductVariant.objects.select_related("product", "product__primary_category")
        .prefetch_related("images")
        .filter(
            Q(product__primary_category__uid__in=category_ids)
            | Q(product__categories__uid__in=category_ids),
            stock_qty__gt=0,
        )
        .exclude(product__uid__in=purchased_product_ids)
        .distinct("product")
        .order_by("product", "-discount_percent")[:10]
    )
 
    serializer = ProductListSerializer(
        recommended, many=True, context={"request": request}
    )
 
    return Response({"recommended_products": serializer.data})