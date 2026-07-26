# import stripe
# import json

# from django.utils import timezone
# from django.conf import settings
# from django.db import transaction
# from django.views.decorators.csrf import csrf_exempt

# from rest_framework.decorators import api_view,permission_classes
# from rest_framework.permissions import IsAuthenticated
# from rest_framework.response import Response
# from django.http import JsonResponse

# from apps.cart.models import Cart
# from apps.orders.models import Order, OrderItem, Refund, OrderCancellation, OrderReturn
# from django.contrib.auth.models import User


# stripe.api_key = settings.STRIPE_SECRET_KEY



# @api_view(["POST"])
# @permission_classes([IsAuthenticated])
# def create_checkout_session(request):
#     if request.method == "POST":
#         try:
#             data = request.data if request.data else json.loads(request.body)
#             user_email = data.get("email", request.user.email)

#             cart = Cart.objects.filter(user=request.user).first()

#             if not cart or not cart.cart_items.exists():
#                 return Response({"error": "Cart is Empty"}, status=400)

#             line_items = []

#             coupon_code_used = cart.coupon.coupon_code if cart.coupon else None
#             discount_applied = float(cart.discount_amount) if cart.coupon else 0.0

#             shipping_cost = cart.shipping_cost
#             final_total_amount = float(cart.total_price)
#             product_total = final_total_amount - float(shipping_cost)

#             gst_rate = 0.18
#             base_price = product_total / (1 + gst_rate)
#             tax_amount = round(product_total - base_price, 2)

#             with transaction.atomic():
#                 order = Order.objects.create(
#                     user=request.user,
#                     email=user_email,

#                     full_name=data.get("full_name"),
#                     phone=str(data.get("phone")),
#                     address_line=data.get("address_line"),
#                     city=data.get("city"),
#                     state=data.get("state"),
#                     landmark=data.get("landmark"),
#                     postal_code=data.get("pincode"),

#                     tax_amount=tax_amount,
#                     shipping_cost=shipping_cost,
#                     total_amount=final_total_amount,

#                     coupon_used=coupon_code_used,
#                     discount_amount=discount_applied,
#                 )

#                 for item in cart.cart_items.all():
#                     selling_price = float(item.variant.price)
#                     image_url = request.build_absolute_uri(
#                         item.variant.images.all().first().image.url
#                     )

#                     line_items.append({
#                         "price_data": {
#                             "currency": "inr",
#                             "product_data": {
#                                 "name": item.variant.product.title,
#                                 "images": [image_url],
#                             },
#                             "unit_amount": int(selling_price * 100),
#                         },
#                         "quantity": item.quantity,
#                     })

#                     OrderItem.objects.create(
#                         order=order,
#                         product=item.variant,
#                         product_name=item.variant.product.title,
#                         sku=item.variant.sku,
#                         cost_price=item.variant.cost_price,
#                         price=selling_price,
#                         quantity=item.quantity,
#                         original_price=item.variant.mrp,
#                     )

#             if shipping_cost > 0:
#                 line_items.append({
#                     "price_data": {
#                         "currency": "inr",
#                         "product_data": {"name": "Shipping Fee"},
#                         "unit_amount": int(shipping_cost * 100),
#                     },
#                     "quantity": 1,
#                 })

#             checkout_kwargs = {
#                 "payment_method_types": ["card"],
#                 "line_items": line_items,
#                 "mode": "payment",
#                 "metadata": {
#                     "user_id": request.user.id,
#                     "order_id": str(order.uid),
#                 },
#                 "success_url": f"{settings.FRONTEND_URL}/checkout/success?session_id={{CHECKOUT_SESSION_ID}}",
#                 "cancel_url": f"{settings.FRONTEND_URL}/cart",
#             }

#             if cart.coupon and discount_applied > 0:
#                 stripe_coupon = stripe.Coupon.create(
#                     amount_off=int(discount_applied * 100),
#                     currency="inr",
#                     duration="once",
#                     name=f"Discount: {cart.coupon.coupon_code}",
#                 )
#                 checkout_kwargs["discounts"] = [{"coupon": stripe_coupon.id}]

#             session = stripe.checkout.Session.create(**checkout_kwargs)

#             order.transaction_id = session.id
#             order.save()

#             return JsonResponse({"checkout_url": session.url})

#         except Exception as e:
#             print(f"Checkout Error: {e}")
#             return JsonResponse({"error": str(e)}, status=500)


# @csrf_exempt
# def stripe_webhook(request): 
#     payload = request.body
#     sig_header = request.META.get("HTTP_STRIPE_SIGNATURE")
#     endpoint_secret = settings.STRIPE_WEBHOOK_SECRET

#     try:
#         event = stripe.Webhook.construct_event(payload, sig_header, endpoint_secret)
#     except ValueError:
#         return JsonResponse({"status": "invalid payload"}, status=400)
#     except stripe.error.SignatureVerificationError:
#         return JsonResponse({"status": "invalid signature"}, status=400)

#     print(f"🔔 WEBHOOK RECEIVED: {event['type']}", flush=True)

#     event_type = str(event.type).strip()

#     # -----------------------------------------------------------
#     # ✅ EVENT 1: PAYMENT SUCCESSFUL
#     # -----------------------------------------------------------
#     if event_type == "checkout.session.completed":
#         session = event.data.object

#         try:
#             metadata = session.metadata if hasattr(session, "metadata") and session.metadata else {}

#             user_id = getattr(metadata, "user_id", None)
#             order_id = getattr(metadata, "order_id", None)

#             if order_id:
#                 try:
#                     order = Order.objects.get(uid=order_id)

#                     order.status = "Paid"
#                     order.is_paid = True

#                     payment_intent_id = getattr(session, "payment_intent", None)
#                     if payment_intent_id:
#                         order.transaction_id = payment_intent_id

#                     order.save()

#                     if user_id:
#                         try:
#                             user_instance = User.objects.get(id=int(user_id))
#                             cart = Cart.objects.filter(user=user_instance).first()

#                             if cart:
#                                 if cart.coupon:
#                                     cart.coupon.used_by.add(user_instance)

#                                 cart.cart_items.all().delete()
#                                 cart.coupon = None
#                                 cart.save()

#                         except Exception as cart_err:
#                             print(f"⚠️ Cart Update Error: {cart_err}", flush=True)

#                 except Order.DoesNotExist:
#                     print(f"❌ Order {order_id} not found in DB", flush=True)
#                     return JsonResponse({"status": "Order not found"}, status=404)

#         except Exception as e:
#             print(f"💥 CRITICAL ERROR in webhook: {e}", flush=True)
#             return JsonResponse({"error": str(e)}, status=500)

#     # -----------------------------------------------------------
#     # 💸 EVENT 2: PAYMENT REFUNDED
#     # -----------------------------------------------------------
#     elif event_type == "charge.refunded":
#         charge = event.data.object
#         payment_intent = getattr(charge, "payment_intent", None)

#         if payment_intent:
#             try:
#                 order = Order.objects.get(transaction_id=payment_intent)

#                 order.refund_status = "Completed"

#                 if order.status == "Returned":
#                     order.status = "Refunded"

#                 order.save()

#                 # NEW: update the matching Refund row too (order.save() only
#                 # touches Order.refund_status / Order.refunded_at — this is
#                 # the detailed per-attempt record with the gateway id).
#                 refund_obj = order.refunds.filter(status__in=["initiated", "processing"]).order_by("-created_at").first()
#                 if refund_obj:
#                     refund_obj.status = "completed"
#                     refund_obj.completed_at = timezone.now()
#                     if not refund_obj.gateway_refund_id:
#                         refund_obj.gateway_refund_id = getattr(charge, "id", "") or payment_intent
#                     refund_obj.save()

#                 print(f"✅ Order {order.uid} marked as REFUND COMPLETED!", flush=True)
#             except Order.DoesNotExist:
#                 print(f"⚠️ Refund event aagaya par Order match nahi hua", flush=True)

#     # -----------------------------------------------------------
#     # ❌ EVENT 3: CHECKOUT EXPIRED / PAYMENT FAILED
#     # -----------------------------------------------------------
#     elif event_type == "checkout.session.expired":
#         session = event.data.object
#         metadata = session.metadata if hasattr(session, "metadata") and session.metadata else {}
#         order_id = metadata.get("order_id")

#         if order_id:
#             try:
#                 order = Order.objects.get(uid=order_id)
#                 if not order.is_paid:
#                     order.status = "Failed"
#                     order.save()
#             except Order.DoesNotExist:
#                 pass

#     else:
#         print(f"ℹ️ Unhandled event type ignored: '{event_type}'", flush=True)

#     return JsonResponse({"status": "success"}, status=200)


# @api_view(["POST"])
# @permission_classes([IsAuthenticated])
# def cancel_order(request, order_id):
#     try:
#         order = Order.objects.get(uid=order_id, user=request.user)

#         forbidden_statuses = ["Shipped", "Out for Delivery", "Delivered", "Cancelled", "Returned", "Refunded", "Failed"]

#         if order.status in forbidden_statuses:
#             return Response(
#                 {
#                     "success": False,
#                     "error": f"Order cannot be Cancelled. It is already {order.status}.",
#                 },
#                 status=400,
#             )

#         refund_obj = None

#         # Stripe Refund Logic
#         if order.is_paid and order.transaction_id:
#             try:
#                 refund = stripe.Refund.create(payment_intent=order.transaction_id)

#                 if refund.status == "succeeded":
#                     order.refund_status = "Completed"
#                 else:
#                     order.refund_status = "Pending"

#                 # NEW: detailed record of this refund attempt
#                 refund_obj = Refund.objects.create(
#                     order=order,
#                     source="cancellation",
#                     amount=order.total_amount,
#                     method="original_payment",
#                     gateway_refund_id=refund.id,
#                     status="completed" if refund.status == "succeeded" else "processing",
#                     completed_at=timezone.now() if refund.status == "succeeded" else None,
#                 )

#             except stripe.error.StripeError as e:
#                 return Response({"success": False, "error": f"Refund failed: {str(e)}"}, status=500)

#         order.status = "Cancelled"
#         order.save()

#         # NEW: cancellation record (reason is optional from the frontend —
#         # pass {"reason": "..."} in the POST body if you want to collect it)
#         OrderCancellation.objects.update_or_create(
#             order=order,
#             defaults={
#                 "reason": request.data.get("reason", ""),
#                 "cancelled_by": "customer",
#             },
#         )

#         # NOTE: Agar aap inventory manage kar rahe hain,
#         # toh yahan product ka stock wapas badha (increment) sakte hain.

#         return Response(
#             {
#                 "success": True,
#                 "message": "Order has been cancelled and refund initiated (if applicable)."
#             },
#             status=200,
#         )

#     except Order.DoesNotExist:
#         return Response({"success": False, "error": "Order Not Found."}, status=404)
#     except Exception as e:
#         return Response({"success": False, "error": "Failed To Cancel Order"}, status=500)


# @api_view(["POST"])
# @permission_classes([IsAuthenticated])
# def return_order(request, order_id):
#     try:
#         order = Order.objects.get(uid=order_id, user=request.user)

#         if order.status != "Delivered":
#             return Response(
#                 {
#                     "success": False,
#                     "error": f"Only delivered orders can be returned. Current status is {order.status}."
#                 },
#                 status=400,
#             )

#         if order.is_paid and order.transaction_id:
#             try:
#                 refund = stripe.Refund.create(payment_intent=order.transaction_id)

#                 if refund.status == "succeeded":
#                     order.refund_status = "Completed"
#                 else:
#                     order.refund_status = "Pending"

#                 Refund.objects.create(
#                     order=order,
#                     source="return",
#                     amount=order.total_amount,
#                     method="original_payment",
#                     gateway_refund_id=refund.id,
#                     status="completed" if refund.status == "succeeded" else "processing",
#                     completed_at=timezone.now() if refund.status == "succeeded" else None,
#                 )

#             except stripe.error.StripeError as e:
#                 return Response({"success": False, "error": f"Refund failed: {str(e)}"}, status=500)

#         order.status = "Returned"
#         order.save()

#         OrderReturn.objects.update_or_create(
#             order=order,
#             defaults={
#                 "reason": request.data.get("reason", ""),
#                 "status": "requested",
#             },
#         )

#         return Response(
#             {"success": True, "message": "Return has been initiated successfully."}, status=200
#         )

#     except Order.DoesNotExist:
#         return Response({"success": False, "error": "Order not found."}, status=404)
#     except Exception as e:
#         return Response({"success": False, "error": str(e)}, status=500)














import stripe
import json

from datetime import timedelta

from django.utils import timezone
from django.conf import settings
from django.db import transaction
from django.views.decorators.csrf import csrf_exempt

from rest_framework.decorators import api_view,permission_classes
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response
from django.http import JsonResponse

from apps.cart.models import Cart
from apps.orders.models import Order, OrderItem, Refund, OrderCancellation, OrderReturn
from apps.orders.constants import CANCELLABLE_STATUSES, RETURN_WINDOW_DAYS
from django.contrib.auth.models import User


stripe.api_key = settings.STRIPE_SECRET_KEY



@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_checkout_session(request):
    if request.method == "POST":
        try:
            data = request.data if request.data else json.loads(request.body)
            user_email = data.get("email", request.user.email)

            cart = Cart.objects.filter(user=request.user).first()

            if not cart or not cart.cart_items.exists():
                return Response({"error": "Cart is Empty"}, status=400)

            line_items = []

            coupon_code_used = cart.coupon.coupon_code if cart.coupon else None
            discount_applied = float(cart.discount_amount) if cart.coupon else 0.0

            shipping_cost = cart.shipping_cost
            final_total_amount = float(cart.total_price)
            product_total = final_total_amount - float(shipping_cost)

            gst_rate = 0.18
            base_price = product_total / (1 + gst_rate)
            tax_amount = round(product_total - base_price, 2)

            with transaction.atomic():
                order = Order.objects.create(
                    user=request.user,
                    email=user_email,

                    full_name=data.get("full_name"),
                    phone=str(data.get("phone")),
                    address_line=data.get("address_line"),
                    city=data.get("city"),
                    state=data.get("state"),
                    landmark=data.get("landmark"),
                    postal_code=data.get("pincode"),

                    tax_amount=tax_amount,
                    shipping_cost=shipping_cost,
                    total_amount=final_total_amount,

                    coupon_used=coupon_code_used,
                    discount_amount=discount_applied,
                )

                for item in cart.cart_items.all():
                    selling_price = float(item.variant.price)
                    image_url = request.build_absolute_uri(
                        item.variant.images.all().first().image.url
                    )

                    line_items.append({
                        "price_data": {
                            "currency": "inr",
                            "product_data": {
                                "name": item.variant.product.title,
                                "images": [image_url],
                            },
                            "unit_amount": int(selling_price * 100),
                        },
                        "quantity": item.quantity,
                    })

                    OrderItem.objects.create(
                        order=order,
                        product=item.variant,
                        product_name=item.variant.product.title,
                        sku=item.variant.sku,
                        cost_price=item.variant.cost_price,
                        price=selling_price,
                        quantity=item.quantity,
                        original_price=item.variant.mrp,
                    )

            if shipping_cost > 0:
                line_items.append({
                    "price_data": {
                        "currency": "inr",
                        "product_data": {"name": "Shipping Fee"},
                        "unit_amount": int(shipping_cost * 100),
                    },
                    "quantity": 1,
                })

            checkout_kwargs = {
                "payment_method_types": ["card"],
                "line_items": line_items,
                "mode": "payment",
                "metadata": {
                    "user_id": request.user.id,
                    "order_id": str(order.uid),
                },
                "success_url": f"{settings.FRONTEND_URL}/checkout/success?session_id={{CHECKOUT_SESSION_ID}}",
                "cancel_url": f"{settings.FRONTEND_URL}/cart",
            }

            if cart.coupon and discount_applied > 0:
                stripe_coupon = stripe.Coupon.create(
                    amount_off=int(discount_applied * 100),
                    currency="inr",
                    duration="once",
                    name=f"Discount: {cart.coupon.coupon_code}",
                )
                checkout_kwargs["discounts"] = [{"coupon": stripe_coupon.id}]

            session = stripe.checkout.Session.create(**checkout_kwargs)

            order.transaction_id = session.id
            order.save()

            return JsonResponse({"checkout_url": session.url})

        except Exception as e:
            print(f"Checkout Error: {e}")
            return JsonResponse({"error": str(e)}, status=500)


@csrf_exempt
def stripe_webhook(request):
    payload = request.body
    sig_header = request.META.get("HTTP_STRIPE_SIGNATURE")
    endpoint_secret = settings.STRIPE_WEBHOOK_SECRET

    try:
        event = stripe.Webhook.construct_event(payload, sig_header, endpoint_secret)
    except ValueError:
        return JsonResponse({"status": "invalid payload"}, status=400)
    except stripe.error.SignatureVerificationError:
        return JsonResponse({"status": "invalid signature"}, status=400)

    print(f"🔔 WEBHOOK RECEIVED: {event['type']}", flush=True)

    event_type = str(event.type).strip()

    # -----------------------------------------------------------
    # ✅ EVENT 1: PAYMENT SUCCESSFUL
    # -----------------------------------------------------------
    if event_type == "checkout.session.completed":
        session = event.data.object

        try:
            metadata = session.metadata if hasattr(session, "metadata") and session.metadata else {}

            user_id = getattr(metadata, "user_id", None)
            order_id = getattr(metadata, "order_id", None)

            if order_id:
                try:
                    order = Order.objects.get(uid=order_id)

                    order.status = "Paid"
                    order.is_paid = True

                    payment_intent_id = getattr(session, "payment_intent", None)
                    if payment_intent_id:
                        order.transaction_id = payment_intent_id

                    order.save()

                    if user_id:
                        try:
                            user_instance = User.objects.get(id=int(user_id))
                            cart = Cart.objects.filter(user=user_instance).first()

                            if cart:
                                if cart.coupon:
                                    cart.coupon.used_by.add(user_instance)

                                cart.cart_items.all().delete()
                                cart.coupon = None
                                cart.save()

                        except Exception as cart_err:
                            print(f"⚠️ Cart Update Error: {cart_err}", flush=True)

                except Order.DoesNotExist:
                    print(f"❌ Order {order_id} not found in DB", flush=True)
                    return JsonResponse({"status": "Order not found"}, status=404)

        except Exception as e:
            print(f"💥 CRITICAL ERROR in webhook: {e}", flush=True)
            return JsonResponse({"error": str(e)}, status=500)

    # -----------------------------------------------------------
    # 💸 EVENT 2: PAYMENT REFUNDED
    # -----------------------------------------------------------
    elif event_type == "charge.refunded":
        charge = event.data.object
        payment_intent = getattr(charge, "payment_intent", None)

        if payment_intent:
            try:
                order = Order.objects.get(transaction_id=payment_intent)

                order.refund_status = "Completed"

                if order.status == "Returned":
                    order.status = "Refunded"

                order.save()

                # NEW: update the matching Refund row too (order.save() only
                # touches Order.refund_status / Order.refunded_at — this is
                # the detailed per-attempt record with the gateway id).
                refund_obj = order.refunds.filter(status__in=["initiated", "processing"]).order_by("-created_at").first()
                if refund_obj:
                    refund_obj.status = "completed"
                    refund_obj.completed_at = timezone.now()
                    if not refund_obj.gateway_refund_id:
                        refund_obj.gateway_refund_id = getattr(charge, "id", "") or payment_intent
                    refund_obj.save()

                print(f"✅ Order {order.uid} marked as REFUND COMPLETED!", flush=True)
            except Order.DoesNotExist:
                print(f"⚠️ Refund event aagaya par Order match nahi hua", flush=True)

    # -----------------------------------------------------------
    # ❌ EVENT 3: CHECKOUT EXPIRED / PAYMENT FAILED
    # -----------------------------------------------------------
    elif event_type == "checkout.session.expired":
        session = event.data.object
        metadata = session.metadata if hasattr(session, "metadata") and session.metadata else {}
        order_id = metadata.get("order_id")

        if order_id:
            try:
                order = Order.objects.get(uid=order_id)
                if not order.is_paid:
                    order.status = "Failed"
                    order.save()
            except Order.DoesNotExist:
                pass

    else:
        print(f"ℹ️ Unhandled event type ignored: '{event_type}'", flush=True)

    return JsonResponse({"status": "success"}, status=200)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def cancel_order(request, order_id):
    try:
        order = Order.objects.get(uid=order_id, user=request.user)

        # Same rule the serializer's `can_cancel` flag uses — kept in one
        # place (apps/orders/constants.py) so they can't drift apart.
        if order.status not in CANCELLABLE_STATUSES:
            return Response(
                {
                    "success": False,
                    "error": f"Order cannot be Cancelled. It is already {order.status}.",
                },
                status=400,
            )

        refund_obj = None

        # Stripe Refund Logic
        if order.is_paid and order.transaction_id:
            try:
                refund = stripe.Refund.create(payment_intent=order.transaction_id)

                if refund.status == "succeeded":
                    order.refund_status = "Completed"
                else:
                    order.refund_status = "Pending"

                # NEW: detailed record of this refund attempt
                refund_obj = Refund.objects.create(
                    order=order,
                    source="cancellation",
                    amount=order.total_amount,
                    method="original_payment",
                    gateway_refund_id=refund.id,
                    status="completed" if refund.status == "succeeded" else "processing",
                    completed_at=timezone.now() if refund.status == "succeeded" else None,
                )

            except stripe.error.StripeError as e:
                return Response({"success": False, "error": f"Refund failed: {str(e)}"}, status=500)

        order.status = "Cancelled"
        order.save()

        # NEW: cancellation record (reason is optional from the frontend —
        # pass {"reason": "..."} in the POST body if you want to collect it)
        OrderCancellation.objects.update_or_create(
            order=order,
            defaults={
                "reason": request.data.get("reason", ""),
                "cancelled_by": "customer",
            },
        )

        # NOTE: Agar aap inventory manage kar rahe hain,
        # toh yahan product ka stock wapas badha (increment) sakte hain.

        return Response(
            {
                "success": True,
                "message": "Order has been cancelled and refund initiated (if applicable)."
            },
            status=200,
        )

    except Order.DoesNotExist:
        return Response({"success": False, "error": "Order Not Found."}, status=404)
    except Exception as e:
        return Response({"success": False, "error": "Failed To Cancel Order"}, status=500)


@api_view(["POST"])
@permission_classes([IsAuthenticated])
def return_order(request, order_id):
    try:
        order = Order.objects.get(uid=order_id, user=request.user)

        if order.status != "Delivered":
            return Response(
                {
                    "success": False,
                    "error": f"Only delivered orders can be returned. Current status is {order.status}."
                },
                status=400,
            )

        # NEW: return-window validation — this was completely missing
        # before, so a delivered order could be returned at any time,
        # no matter how old.
        if not order.delivered_at:
            return Response(
                {"success": False, "error": "Delivery date not recorded for this order, cannot process return."},
                status=400,
            )

        return_deadline = order.delivered_at + timedelta(days=RETURN_WINDOW_DAYS)
        if timezone.now() > return_deadline:
            return Response(
                {
                    "success": False,
                    "error": (
                        f"Return window has expired. Returns are only accepted within "
                        f"{RETURN_WINDOW_DAYS} days of delivery (deadline was {return_deadline:%d %b %Y})."
                    ),
                },
                status=400,
            )

        if order.is_paid and order.transaction_id:
            try:
                refund = stripe.Refund.create(payment_intent=order.transaction_id)

                if refund.status == "succeeded":
                    order.refund_status = "Completed"
                else:
                    order.refund_status = "Pending"

                Refund.objects.create(
                    order=order,
                    source="return",
                    amount=order.total_amount,
                    method="original_payment",
                    gateway_refund_id=refund.id,
                    status="completed" if refund.status == "succeeded" else "processing",
                    completed_at=timezone.now() if refund.status == "succeeded" else None,
                )

            except stripe.error.StripeError as e:
                return Response({"success": False, "error": f"Refund failed: {str(e)}"}, status=500)

        order.status = "Returned"
        order.save()

        OrderReturn.objects.update_or_create(
            order=order,
            defaults={
                "reason": request.data.get("reason", ""),
                "status": "requested",
            },
        )

        return Response(
            {"success": True, "message": "Return has been initiated successfully."}, status=200
        )

    except Order.DoesNotExist:
        return Response({"success": False, "error": "Order not found."}, status=404)
    except Exception as e:
        return Response({"success": False, "error": str(e)}, status=500)