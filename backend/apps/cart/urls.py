from django.urls import path

from .views.cart import (
    get_cart,
    add_to_cart,
    remove_from_cart,
    update_quantity,
    merge_cart,
    clear_cart,
)
from .views.wishlist import (
    wishlist_view,
    check_wishlist_status,
    move_to_cart_from_wishlist,
)
from .views.coupon import (
    apply_coupon,
    remove_coupon,
)

urlpatterns = [

    # ── Cart ──
    path("", get_cart),
    path("add-to-cart/", add_to_cart),
    path("remove-from-cart/", remove_from_cart),
    path("update-quantity/", update_quantity),
    path("merge-cart/", merge_cart),
    path("clear-cart/", clear_cart),

    # ── Wishlist ──
    path("wishlist/", wishlist_view, name="wishlist"),
    path("wishlist/check/<str:variant_id>/", check_wishlist_status, name="check-wishlist"),
    path("move-to-cart/", move_to_cart_from_wishlist),

    # ── Coupon ──
    path("apply-coupon/", apply_coupon),
    path("remove-coupon/", remove_coupon),

]