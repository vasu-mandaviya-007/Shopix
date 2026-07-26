# apps/orders/constants.py
"""
Single source of truth for cancel/return eligibility so the serializer
(read-only flags shown to frontend) and the actual cancel/return views
(that enforce it) never drift apart.
"""

# Order can be cancelled only while it's still before dispatch.
# Once it's Shipped / Out for Delivery / Delivered, customer can't self-cancel.
CANCELLABLE_STATUSES = ["Pending", "Paid", "On Hold", "Processing"]

# How many days after delivery a return request is allowed.
# (Flipkart-style: varies 7-30 days by category in real life; keeping it a
# single global constant for now — easy to make per-category later.)
RETURN_WINDOW_DAYS = 7