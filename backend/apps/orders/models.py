from apps.base.models import BaseModel
from django.db import models
from django.contrib.auth.models import User
from apps.products.models import ProductVariant
from django.utils import timezone
from django.db.models import Sum


class Address(BaseModel):
    user = models.ForeignKey(User, on_delete=models.CASCADE)
    addressType = models.CharField(
        max_length=20, choices=[("Home", "Home"), ("Work", "Work")], default="Home"
    )
    full_name = models.CharField(max_length=100)
    phone = models.DecimalField(max_digits=15, decimal_places=0)
    alternative_phone = models.DecimalField(
        max_digits=15, decimal_places=0, null=True, blank=True
    )
    address_line = models.CharField(max_length=255)
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    pincode = models.CharField(max_length=20)
    landmark = models.CharField(max_length=100, null=True, blank=True)
    country = models.CharField(max_length=100, default="INDIA")
    is_default = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.full_name} - {self.address_line}"


class Order(BaseModel):

    STATUS_TIMESTAMP_FIELDS = {
        "Paid": "confirmed_at",
        "Shipped": "shipped_at",
        "Out for Delivery": "out_for_delivery_at",
        "Delivered": "delivered_at",
        "Cancelled": "cancelled_at",
        "Returned": "return_requested_at",
        "Refunded": "refunded_at",
    }

    # Contact Info
    user = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name="orders")
    email = models.EmailField()

    # Shipping Address
    address_type = models.CharField(
        max_length=20,
        choices=[("Home", "Home"), ("Work", "Work")],
        default="Home",
    )
    full_name = models.CharField(max_length=100)
    address_line = models.TextField(max_length=255, null=True, blank=True)
    phone = models.CharField(max_length=15, null=True, blank=True)
    city = models.CharField(max_length=100, null=True, blank=True)
    state = models.CharField(max_length=100, null=True, blank=True)
    landmark = models.CharField(max_length=100, null=True, blank=True)
    postal_code = models.CharField(max_length=20, null=True, blank=True)

    # Delivery Info
    courier_name = models.CharField(max_length=100, null=True, blank=True, help_text="e.g., BlueDart, Delhivery")
    tracking_number = models.CharField(max_length=100, null=True, blank=True)

    # Payment Info
    coupon_used = models.CharField(max_length=50, blank=True, null=True)
    discount_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)

    # Tax and Shipping
    tax_amount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    shipping_cost = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2)

    is_paid = models.BooleanField(default=False)
    refund_status = models.CharField(
        default="Pending",
        choices=[
            ("Pending", "Pending"),
            ("Completed", "Completed"),
        ],
    )

    transaction_id = models.CharField(max_length=100, null=True, blank=True)
    payment_method = models.CharField(max_length=50, default="Stripe")

    status = models.CharField(
        max_length=20,
        default="Pending",
        choices=[
            ("Pending", "Pending (Payment Awaited)"),
            ("Failed", "Failed (Payment Rejected)"),
            ("Paid", "Paid (Order Confirmed)"),
            ("On Hold", "On Hold (Reviewing)"),
            ("Processing", "Processing (Packing)"),
            ("Shipped", "Shipped (Dispatched)"),
            ("Out for Delivery", "Out for Delivery"),
            ("Delivered", "Delivered"),
            ("Cancelled", "Cancelled (By User/Admin)"),
            ("Returned", "Returned (Item Received Back)"),
            ("Refunded", "Refunded (Money Sent Back)"),
        ],
    )

    # NOTE: these five are new. Each one is set exactly once, the first time
    # the order reaches that status — re-saving the same status again does
    # NOT overwrite it (see save() below), so it stays a true "first
    # reached" timestamp even if an admin re-saves the order later.
    confirmed_at = models.DateTimeField(null=True, blank=True)
    shipped_at = models.DateTimeField(null=True, blank=True)
    out_for_delivery_at = models.DateTimeField(null=True, blank=True)
    delivered_at = models.DateTimeField(null=True, blank=True)
    cancelled_at = models.DateTimeField(null=True, blank=True)
    return_requested_at = models.DateTimeField(null=True, blank=True)
    refunded_at = models.DateTimeField(null=True, blank=True)

    class Meta:
        indexes = [models.Index(fields=["is_paid", "status", "created_at"])]

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)
        # Snapshot the status as loaded from DB (or as passed to a brand-new
        # instance) so save() below can tell whether it actually *changed*
        # in this save call, vs. just being re-saved unchanged.
        self._original_status = self.status

    @property
    def total_item(self):
        return self.items.aggregate(total=Sum("quantity"))["total"] or 0

    def save(self, *args, **kwargs):
        is_new = self._state.adding
        status_changed = is_new or self.status != self._original_status

        if self.status == "Delivered" and not self.delivered_at:
            self.delivered_at = timezone.now()
        elif self.status not in ("Delivered", "Returned", "Refunded"):
            self.delivered_at = None

        # Fill in whichever milestone timestamp applies, but only the
        # first time — never clobber an already-recorded milestone.
        timestamp_field = self.STATUS_TIMESTAMP_FIELDS.get(self.status)
        if status_changed and timestamp_field and not getattr(self, timestamp_field):
            setattr(self, timestamp_field, timezone.now())

        super().save(*args, **kwargs)

        if status_changed:
            OrderStatusHistory.objects.create(order=self, status=self.status)
            self._original_status = self.status

    def subtotal(self):
        return (self.total_amount + self.discount_amount) - (self.tax_amount + self.shipping_cost)

    def __str__(self):
        return f"Order {str(self.uid)[:5]}..."


class OrderItem(BaseModel):

    order = models.ForeignKey(Order, related_name="items", on_delete=models.CASCADE)
    product = models.ForeignKey(ProductVariant, on_delete=models.SET_NULL, null=True)

    product_name = models.CharField(max_length=255, null=True, blank=True, help_text="Snapshot of product name at time of purchase")
    sku = models.CharField(max_length=255, null=True, blank=True, help_text="Snapshot of SKU")

    cost_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    original_price = models.DecimalField(max_digits=10, decimal_places=2, null=True, blank=True)
    quantity = models.PositiveIntegerField(default=1)

    @property
    def total_price(self):
        if self.price is None or self.quantity is None:
            return 0
        return self.price * self.quantity

    def save(self, *args, **kwargs):
        if self.product and not self.product_name:
            self.product_name = self.product.product.title
            self.sku = self.product.sku
        super().save(*args, **kwargs)

    def __str__(self):
        return f"{self.product} - {self.quantity}"


class OrderStatusHistory(models.Model):
    """
    One row per status transition, in order. This is the actual source of
    truth for "confirm kab hua / shipped kab hua" etc. — the Order.*_at
    fields above are a convenient denormalized cache of the *first*
    occurrence of each milestone; this table keeps every occurrence,
    including any back-and-forth (e.g. On Hold -> Processing -> On Hold).
    """
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="status_history")
    status = models.CharField(max_length=20)
    changed_at = models.DateTimeField(auto_now_add=True)
    note = models.CharField(max_length=255, blank=True)

    class Meta:
        ordering = ["changed_at"]
        verbose_name_plural = "Order status histories"

    def __str__(self):
        return f"{self.order} -> {self.status} @ {self.changed_at:%Y-%m-%d %H:%M}"


class OrderCancellation(BaseModel):
    order = models.OneToOneField(Order, on_delete=models.CASCADE, related_name="cancellation")
    reason = models.CharField(max_length=255, blank=True)
    cancelled_by = models.CharField(
        max_length=20,
        choices=[("customer", "Customer"), ("admin", "Admin"), ("system", "System")],
        default="customer",
    )

    def __str__(self):
        return f"Cancellation for {self.order}"


class OrderReturn(BaseModel):
    order = models.OneToOneField(Order, on_delete=models.CASCADE, related_name="return_request")
    reason = models.CharField(max_length=255, blank=True)
    return_type = models.CharField(
        max_length=20,
        choices=[("refund", "Refund"), ("replacement", "Replacement")],
        default="refund",
    )
    status = models.CharField(
        max_length=20,
        choices=[
            ("requested", "Requested"),
            ("completed", "Completed"),
        ],
        default="requested",
    )

    def __str__(self):
        return f"Return for {self.order} ({self.status})"


class Refund(BaseModel):
    """
    Kept separate from Order.refund_status (which stays exactly as-is for
    backward compatibility with the existing frontend/webhook). This table
    is the detailed record: which gateway refund id, how much, when it
    actually completed — since a refund is async (bank takes 3-5 days) the
    initiated/completed split matters.
    """
    order = models.ForeignKey(Order, on_delete=models.CASCADE, related_name="refunds")
    source = models.CharField(max_length=20, choices=[("cancellation", "Cancellation"), ("return", "Return")])
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    method = models.CharField(max_length=30, default="original_payment")
    gateway_refund_id = models.CharField(max_length=255, blank=True, help_text="Stripe refund/payment_intent id")
    status = models.CharField(
        max_length=20,
        choices=[
            ("initiated", "Initiated"),
            ("processing", "Processing"),
            ("completed", "Completed"),
            ("failed", "Failed"),
        ],
        default="initiated",
    )
    completed_at = models.DateTimeField(null=True, blank=True)

    def __str__(self):
        return f"Refund {self.amount} for {self.order} ({self.status})"