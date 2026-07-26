from django import forms
from django.contrib import admin
from django.db.models import Count
from unfold.admin import ModelAdmin
from django.utils.html import format_html

from apps.products.models import SpecificationItem
from .models import Category
from apps.categories.widgets import SpecCheckboxSelectMultiple

class CategoryAdminForm(forms.ModelForm):
    filterable_specs = forms.MultipleChoiceField(
        required=False,
        widget=SpecCheckboxSelectMultiple(),
        help_text=(
            "Sirf yahan se select karo -- ye list is category (aur uske "
            "sub-categories) ke products mein actually maujood spec names se "
            "khud-ba-khud banti hai. Kuch bhi select mat karo agar filters "
            "auto-detect (sabse zyada common specs) chahiye."
        ),
    )

    class Meta:
        model = Category
        fields = "__all__"

    def __init__(self, *args, **kwargs):
        super().__init__(*args, **kwargs)

        if self.instance and self.instance.pk:
            scoped_categories = self.instance.get_descendants(include_self=True)

            spec_counts = (
                SpecificationItem.objects.filter(
                    group__product__primary_category__in=scoped_categories
                )
                .values("name")
                .annotate(product_count=Count("group__product", distinct=True))
                .order_by("name")
            )

            counts = {item["name"]: item["product_count"] for item in spec_counts}
            self.fields["filterable_specs"].choices = [(name, name) for name in counts]
            self.fields["filterable_specs"].widget.counts = counts 

        else:
            self.fields["filterable_specs"].choices = []
            self.fields["filterable_specs"].widget.counts = {} 
            self.fields["filterable_specs"].help_text += (
                " (Category save karne ke baad options yahan dikhengi.)"
            )
            
        self.initial["filterable_specs"] = self.instance.filterable_specs or []

    def clean_filterable_specs(self):
        return self.cleaned_data["filterable_specs"]


@admin.register(Category)
class CategoryAdmin(ModelAdmin):
    form = CategoryAdminForm
    list_display = ("image_preview","name", "parent", "slug")
    search_fields = ("name",)
    prepopulated_fields = { 'slug': ('name',)}
    autocomplete_fields = ["parent"]

    ordering = ("-parent", )

    readonly_fields = ["image_preview"]
    fields = ("image_preview", "category_image", "name", "slug", "parent", "filterable_specs")

    @admin.display(description="Category Image")
    def image_preview(self, obj): 
        
        if obj.category_image:
            return format_html(
                '<img src="{}" class="w-10 h-10 object-cover rounded border border-gray-200 shadow-sm" />', 
                obj.category_image.url
            )
        return format_html('<span class="text-gray-300">{}</span>',"-")