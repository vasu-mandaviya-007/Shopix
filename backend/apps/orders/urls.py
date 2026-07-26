from django.urls import path

from apps.orders.views.admin_view import (
    dashboard_api,
    dashboard_invoice_api,
    update_order_status,
)
from apps.orders.views.address import (
    get_addresses,
    add_address,
    manage_address_details,
)
from apps.orders.views.order import (
    get_my_orders,
    get_order_details,
    get_order_success_details,
    get_order_recommended_products,
    download_invoice_pdf,
)
from apps.orders.views.checkout import (
    create_checkout_session,
    stripe_webhook,
    return_order,
    cancel_order,
)

urlpatterns = [
    
    # 1. Admin & Dashboard Routes
    path("dashboard-data/", dashboard_api, name="dashboard_api"),
    path("dashboard/invoice/<str:order_uid>/", dashboard_invoice_api, name="dashboard_invoice_api"),
    path("api/update-status/<str:order_id>/", update_order_status, name="update_status"),

    # 2. Checkout & Payment Webhooks
    path("create-checkout-session/", create_checkout_session, name="create_checkout_session"),
    path("webhook/", stripe_webhook, name="stripe_webhook"),

    # 3. Address Management Routes
    path("addresses/", get_addresses, name="get_addresses"),
    path("addresses/add/", add_address, name="add_address"), # Ye upar hona zaroori hai
    path("addresses/<str:address_uid>/", manage_address_details, name="manage_address_details"),

    # 4. Order Routes
    path("my_orders/", get_my_orders, name="get_my_orders"),
    path("order_details/<str:order_id>/", get_order_details, name="get_order_details"),
    path("invoice/<str:order_id>/", download_invoice_pdf, name="download_invoice_pdf"),
    path("<str:order_id>/recommended-products/", get_order_recommended_products, name="get_order_recommended_products"),

    path("<str:order_id>/return/", return_order, name="return_order"),
    path("<str:order_id>/cancel/", cancel_order, name="cancel_order"),

    path("<str:sid>/", get_order_success_details, name="get_order_success_details"),
]
