from django.contrib.auth.models import User
from django.contrib import admin
from django.db.models import Sum
from django.utils.html import format_html
from django.db.models import Sum
from django.urls import reverse

from apps.base.utils import format_inr
from apps.orders.models import Order
from apps.accounts.models import Profile,EmailOTP

from import_export import resources,fields
from import_export.admin import ImportExportModelAdmin
from unfold.admin import ModelAdmin
from unfold.contrib.import_export.forms import ImportForm,SelectableFieldsExportForm
from unfold.admin import ModelAdmin, StackedInline,TabularInline


@admin.register(Profile)
class ProfileAdmin(ModelAdmin):
    list_display = ["user","phone_number","profile_pic"]


class UserOrderInline(TabularInline) : 
    model = Order
    extra = 0 
    tab = True
    readonly_fields = ["order_link","get_items_summary","total_amount","status","created_at"]
    fields = ["order_link","get_items_summary","total_amount","status","created_at"]
    can_delete = False         

    

    def order_link(self, obj):
        if obj.pk:
            url = reverse('admin:orders_order_change', args=[obj.pk])
            return format_html('<a href="{}" class="font-semibold text-blue-600 dark:text-blue-500 hover:underline dark:hover:text-blue-400 ">{}</a>', url, obj.uid)
        return "-"
    order_link.short_description = "Order ID" 
    

    def get_items_summary(self, obj):
        try:
            item_count = obj.items.count() 
            
            return f"{item_count} Item(s)"
        except:
            return "N/A"
    get_items_summary.short_description = "Order Summary"

    def has_add_permission(self, request,obj):
        return False

# ===================================================================
# 1. PROFILE INLINE (User page ke andar Profile ka form)
# ===================================================================

class ProfileInline(StackedInline): 
    model = Profile
    tab = True
    can_delete = False  # Admin galti se profile delete na kar de 
    verbose_name_plural = 'Customer Profile Details'


# ===================================================================
# 2. CUSTOM USER ADMIN (The CRM Dashboard)
# ===================================================================

admin.site.unregister(User)

class UserResource(resources.ModelResource) : 
    phone = fields.Field(column_name="Phone Number")
    total_orders = fields.Field(column_name="Total Orders")
    total_spent = fields.Field(column_name="Total Spent")

    class Meta:
        model = User
        fields = (
            'id', 'email', 'first_name', 'last_name', 
            'phone', 'total_orders', 'total_spent',
            'is_active', 'date_joined'
        )
        export_order = ('id', 'email', 'first_name', 'last_name', 'phone', 'total_orders', 'total_spent', 'is_active', 'date_joined')

    def dehydrate_phone(self,user) : 
        try : 
            return user.profile.phone if user.profile.phone else "N/A"
        except : 
            return "N/A"

    def dehydrate_total_orders(self,user) : 
        return user.orders.count() 

    def dehydrate_total_spent(self,user) : 
        total = user.orders.filter(status="Delivered").aggregate(Sum("total_amount"))["total_amount__sum"]
        return total if total else 0
    
 
@admin.register(User) 
class CustomUserAdmin(ModelAdmin,ImportExportModelAdmin):

    resource_classes = [UserResource]

    import_form_class = ImportForm
    export_form_class = SelectableFieldsExportForm

    inlines = [ProfileInline,UserOrderInline]  
    
    list_display = [
        "get_name", 
        "get_phone", 
        "is_active_badge", 
        "total_orders",
        "total_spent",
        "last_login",
        "date_joined",
    ]
    
    # Right Side Drawer Filters
    list_filter_submit = True
    list_filter = ["is_active", "date_joined"]
    
    search_fields = ["username", "email", "first_name", "profile__phone"]
    readonly_fields = ['date_joined', 'last_login']
    
    ordering = ("-date_joined",)
 
    fieldsets = (
        ("Account Credentials", {
            "fields": ("email", "first_name", "last_name")
        }),
        ("Account Status", {
            "fields": ("is_active", "is_staff", "date_joined", "last_login")
        }),
    )

    def total_orders(self, obj):
        return obj.orders.count()
    total_orders.short_description = "Total Orders"

    def total_spent(self, obj): 
        total = obj.orders.filter(status='Delivered').aggregate(Sum('total_amount'))['total_amount__sum']
        
        if total:
            return format_inr(total)
        return "₹ 0"
    total_spent.short_description = "Total Spent (LTV)"


    # ===================================================================
    # 3. CUSTOM METHODS FOR BADGES & UI
    # ===================================================================

    @admin.display(description="Name") 
    def get_name(self, obj):
        if hasattr(obj, 'profile') and obj.profile.profile_pic:
            return format_html(
                '<div class="flex items-center gap-3">'
                '<img src="{}" class="w-10 h-10 rounded-full object-cover border border-gray-200" />'
                '<span class="font-medium text-gray-900 dark:text-white">{}</span>'
                '</div>',
                obj.profile.profile_pic.url,obj.email or obj.username
            )
            
        return format_html(
            '<div class="flex items-center gap-3">'
            '<span class="material-symbols-outlined text-gray-400" style="font-size: 40px;">account_circle</span>'
            '<span class="font-medium text-gray-900 dark:text-white">{}</span>'
            '</div>',
            obj.email or obj.username
        )

    @admin.display(description="Phone", ordering="profile__phone_number")
    def get_phone(self, obj):
        if hasattr(obj, 'profile') and obj.profile.phone_number:
            return obj.profile.phone_number
        return "N/A"

    @admin.display(description="Status", ordering="is_active")
    def is_active_badge(self, obj):
        if obj.is_active:
            return format_html(
                '<span class="inline-flex items-center gap-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-100 px-2 py-1 rounded-md text-xs font-semibold">'
                '<span class="material-symbols-outlined" style="font-size: 14px; font-variation-settings: \'FILL\' 1;">check_circle</span> Active'
                '</span>',''
            )
        return format_html(
            '<span class="inline-flex items-center gap-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-100 px-2 py-1 rounded-md text-xs font-semibold">'
            '<span class="material-symbols-outlined" style="font-size: 14px; font-variation-settings: \'FILL\' 1;">block</span> Blocked'
            '</span>',''
        )
    
    @admin.action(description="🚫 Block selected users")  
    def block_users(self, request, queryset):
        updated_count = queryset.update(is_active=False)
        self.message_user(request, f"{updated_count} users have been blocked.")
    
    @admin.action(description="✅ Activate selected users")   
    def activate_users(self, request, queryset): 
        updated_count = queryset.update(is_active=True)
        self.message_user(request, f"{updated_count} users have been activated.")
    
    actions = [block_users, activate_users]
    
    

@admin.register(EmailOTP)
class EmailOTPAdmin(ModelAdmin) : 
    pass
