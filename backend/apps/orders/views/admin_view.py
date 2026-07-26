import json
from datetime import datetime, timedelta

from django.utils import timezone
from django.contrib.admin.views.decorators import staff_member_required
from django.views.decorators.cache import cache_page
from django.views.decorators.csrf import csrf_exempt
from django.http import HttpResponse, JsonResponse
from django.db.models import Sum, F, Q
from django.db.models.functions import TruncDate
from django.contrib.auth.models import User

from apps.products.models import ProductImage, ProductVariant
from apps.orders.models import Order, OrderItem
from apps.orders.utils import generate_order_invoice_pdf


@staff_member_required
def dashboard_invoice_api(request, order_uid):
    order = Order.objects.get(uid=order_uid)
    response = generate_order_invoice_pdf(order)
    if response is None:
        return HttpResponse('Error generating PDF', status=500)
    return response


@cache_page(60 * 5)
def dashboard_api(request):
    start_date_str = request.GET.get('start_date')
    end_date_str = request.GET.get('end_date')
    filter_days = int(request.GET.get('days', 7))

    base_orders = Order.objects.all()
    base_items = OrderItem.objects.all()

    if start_date_str and end_date_str:
        try:
            start_date = datetime.strptime(start_date_str, '%Y-%m-%d').date()
            end_date = datetime.strptime(end_date_str, '%Y-%m-%d').date()

            local_tz = timezone.get_current_timezone()
            start_datetime = timezone.make_aware(datetime.combine(start_date, datetime.min.time()), local_tz)
            end_datetime = timezone.make_aware(datetime.combine(end_date, datetime.max.time()), local_tz)

            base_orders = base_orders.filter(created_at__gte=start_datetime, created_at__lte=end_datetime)
            base_items = base_items.filter(order__created_at__gte=start_datetime, order__created_at__lte=end_datetime)
        except ValueError:
            pass

    elif filter_days == 1:
        local_now = timezone.localtime(timezone.now())
        today_date = local_now.replace(hour=0, minute=0, second=0, microsecond=0)
        base_orders = base_orders.filter(created_at__date=today_date)
        base_items = base_items.filter(order__created_at__date=today_date)
    elif filter_days > 1:
        local_now = timezone.localtime(timezone.now())
        start_date = local_now.date() - timedelta(days=filter_days)
        base_orders = base_orders.filter(created_at__date__gte=start_date)
        base_items = base_items.filter(order__created_at__date__gte=start_date)

    valid_orders = base_orders.filter(is_paid=True).exclude(
        Q(status__icontains='cancel') | Q(status__icontains='return') | Q(status__icontains='refund')
    )
    valid_items = base_items.filter(order__is_paid=True).exclude(
        Q(order__status__icontains='cancel') | Q(order__status__icontains='return') | Q(order__status__icontains='refund')
    )

    profit_aggregation = valid_items.filter(order__is_paid=True).aggregate(
        total_revenue=Sum(F('price') * F('quantity')),
        total_cost=Sum(F('cost_price') * F('quantity'))
    )
    total_revenue = profit_aggregation['total_revenue'] or 0
    net_profit = total_revenue - (profit_aggregation['total_cost'] or 0)

    loss_aggregation = base_orders.filter(
        Q(status__icontains='cancel') | Q(status__icontains='return') | Q(status__icontains='refund')
    ).aggregate(total_loss_amount=Sum('total_amount'))

    total_loss = loss_aggregation['total_loss_amount'] or 0
    total_orders_count = valid_orders.exclude(status="Pending").count()

    aov = (total_revenue / total_orders_count) if total_orders_count > 0 else 0

    pending_orders = base_orders.filter(
        Q(status__icontains='paid') | Q(status__icontains='processing'),
        is_paid=True,
    ).count()

    gross_paid_orders = base_orders.filter(is_paid=True).count()
    # returned_orders_count = base_orders.filter(Q(status__icontains='cancel') | Q(status__icontains='return')).count()

    returned_orders_count = base_orders.filter(
        Q(status__icontains='cancel') | Q(status__icontains='return') | Q(status__icontains='refund')
    ).count()

    return_rate = (returned_orders_count / gross_paid_orders * 100) if gross_paid_orders > 0 else 0

    active_customers = User.objects.filter(is_active=True, is_staff=False).count()

    daily_sales_query = valid_orders.annotate(
        sale_date=TruncDate('created_at')
    ).values('sale_date').annotate(daily_total=Sum('total_amount')).order_by('sale_date')

    sales_dates, sales_amounts = [], []
    daily_sales_map = {item['sale_date']: item['daily_total'] for item in daily_sales_query}

    if start_date_str and end_date_str:
        delta = end_date - start_date
        for i in range(delta.days + 1):
            target_date = start_date + timedelta(days=i)
            sales_dates.append(target_date.strftime("%d %b"))
            sales_amounts.append(float(daily_sales_map.get(target_date, 0)))

    elif filter_days > 0:
        local_today_date = timezone.localtime(timezone.now()).date()
        for i in range(filter_days - 1, -1, -1):
            target_date = local_today_date - timedelta(days=i)
            sales_dates.append(target_date.strftime("%d %b"))
            sales_amounts.append(float(daily_sales_map.get(target_date, 0)))
    else:
        for item in daily_sales_query:
            sales_dates.append(item['sale_date'].strftime("%d %b %y"))
            sales_amounts.append(float(item['daily_total']))

    top_products_query = valid_items.filter(order__is_paid=True).values(
        'product__uid', 'product__product__uid', 'product__product__title',
    ).annotate(product_revenue=Sum(F('price') * F('quantity'))).order_by('-product_revenue')[:5]

    top_variant_ids = [item['product__uid'] for item in top_products_query]
    main_images = ProductImage.objects.filter(variant_id__in=top_variant_ids, is_main=True)
    image_dict = {img.variant_id: img.image.url for img in main_images if img.image}

    top_products_list = [
        {
            "uid": row['product__product__uid'],
            "title": f"{row['product__product__title']}",
            "revenue": float(row['product_revenue']),
            "image": image_dict.get(row['product__uid'], "")
        } for row in top_products_query
    ]

    top_states_query = base_orders.filter(is_paid=True).values('state').annotate(state_total=Sum('total_amount')).order_by('-state_total')[:5]
    top_states_list = [{"state_name": row['state'] or "Unknown", "total_sales": float(row['state_total'])} for row in top_states_query]

    activities = []

    recent_orders = Order.objects.all().order_by('-created_at')[:4]
    for o in recent_orders:
        if 'cancel' in o.status.lower() or 'return' in o.status.lower():
            activities.append({
                "message": f"Order #{o.uid} was {o.status.lower()}",
                "timestamp": o.created_at,
                "icon": "cancel",
                "css_class": "bg-rose-100 text-rose-600 dark:bg-rose-500/10! dark:text-rose-400!"
            })
        else:
            activities.append({
                "message": f"New order #{o.uid} placed for ₹{o.total_amount}",
                "timestamp": o.created_at,
                "icon": "shopping_cart",
                "css_class": "bg-blue-100 text-blue-600 dark:bg-blue-500/10! dark:text-blue-400!"
            })

    recent_users = User.objects.filter(is_staff=False).order_by('-date_joined')[:2]
    for u in recent_users:
        activities.append({
            "message": f"New customer '{u.first_name or u.username}' registered",
            "timestamp": u.date_joined,
            "icon": "person_add",
            "css_class": "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10! dark:text-emerald-400!"
        })

    low_stocks = ProductVariant.objects.filter(stock_qty__lt=5).order_by('stock_qty')[:2]
    for ls in low_stocks:
        activities.append({
            "message": f"Stock alert: '{ls.product.title[:15]}...' is below 5",
            "timestamp": timezone.now(),
            "icon": "warning",
            "css_class": "bg-orange-100 text-orange-600 dark:bg-orange-500/10! dark:text-orange-400!"
        })

    activities.sort(key=lambda x: x['timestamp'], reverse=True)

    formatted_activities = []
    for act in activities[:6]:
        formatted_activities.append({
            "message": act["message"],
            "time_iso": act["timestamp"].isoformat(),
            "icon": act["icon"],
            "css_class": act["css_class"]
        })

    return JsonResponse({
        "total_revenue": total_revenue,
        "net_profit": net_profit,
        "total_orders": total_orders_count,
        "total_loss": total_loss,
        "aov": aov,
        "pending_orders": pending_orders,
        "return_rate": return_rate,
        "active_customers": active_customers,
        "sales_dates": sales_dates,
        "sales_amounts": sales_amounts,
        "top_products": top_products_list,
        "top_states": top_states_list,
        "activities": formatted_activities,
    })


@staff_member_required
@csrf_exempt
def update_order_status(request, order_id):
    """
    Admin-only status update. This was previously wide open — @csrf_exempt
    with NO auth/permission check at all, meaning any request (even
    unauthenticated) could flip any order to any status. Added
    @staff_member_required, same pattern already used elsewhere in this
    file (dashboard_invoice_api).

    Also now accepts optional courier_name / tracking_number / note so a
    single "mark as Shipped" action from the admin panel can attach the
    AWB number in the same call. Everything else (history logging,
    milestone timestamps) happens automatically inside Order.save().
    """
    if request.method == 'POST':
        data = json.loads(request.body)
        order = Order.objects.get(uid=order_id)

        if data.get('courier_name'):
            order.courier_name = data['courier_name']
        if data.get('tracking_number'):
            order.tracking_number = data['tracking_number']

        order.status = data.get('status')
        order.save()

        if data.get('note'):
            # attach the note to the history row save() just created
            latest = order.status_history.last()
            if latest:
                latest.note = data['note']
                latest.save(update_fields=['note'])

        return JsonResponse({"status": "success"})

    return JsonResponse({"status": "error", "error": "Only POST method allowed"}, status=405)

