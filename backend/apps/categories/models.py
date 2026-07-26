from django.db import models
from apps.base.models import BaseModel
from cloudinary.models import CloudinaryField



class Category(BaseModel): 

    name = models.CharField(max_length=255)
    category_image = CloudinaryField("image", blank=True, null=True, folder="ecommerce/category_image")
    slug = models.SlugField(unique=True)
    parent = models.ForeignKey(
        "self", on_delete=models.CASCADE, null=True, blank=True, related_name="children"
    )

    def get_descendants(self, include_self=False):
        """Every descendant at every depth (recursive), optionally including
        this category itself. Used by the admin to scope the filterable-specs
        picker to only this category's actual products."""
        result = [self] if include_self else []
        for child in self.children.all():
            result.append(child)
            result.extend(child.get_descendants())
        return result

    filterable_specs = models.JSONField(
        default=list,
        blank=True,
        help_text=(
            "Optional. Spec names to show as filters for this category "
            "(e.g. [\"RAM\", \"Color\", \"Internal Storage\"]). "
            "Leave empty to auto-detect filters from actual product data instead."
        ),
    )

    class Meta:
        verbose_name_plural = "Categories"

    def get_category_path(category):
        path = []
        while category:
            path.insert(0, category)
            category = category.parent
        return path

    def get_full_name(self) : 
        full_path = [self.name]
        parent = self.parent
        while parent is not None:
            full_path.append(parent.name)
            parent = parent.parent
        return " > ".join(full_path[::-1])

    def __str__(self):
        full_path = [self.name]
        k = self.parent
        while k is not None:
            full_path.append(k.name)
            k = k.parent
        return " > ".join(full_path[::-1])
