from apps.cart.models import Cart

MAX_QTY_PER_ITEM = 5 


def _get_cart(request):
    if request.user.is_authenticated:
        cart, _ = Cart.objects.get_or_create(user=request.user)
        return cart

    cart_id = request.headers.get("X-Cart-ID")
    if cart_id:
        try:
            return Cart.objects.get(uid=cart_id)
        except Cart.DoesNotExist:
            return None

    return None

