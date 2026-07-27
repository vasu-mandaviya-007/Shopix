# from .models import SpecificationItem


# def resolve_filter_category(category):
#     """
#     Walk up the category tree starting at `category` and return the
#     first ancestor (or itself) that has an explicit `filterable_specs`
#     list configured in the DB. Returns None if nothing in the chain has
#     one configured -- caller should fall back to fully dynamic mode.
 
#     This replaces the old hardcoded "go up exactly one level if we're
#     more than 2 levels deep" heuristic, which broke the moment the tree
#     wasn't exactly 3 levels deep.
#     """
#     node = category
#     while node:
#         if node.filterable_specs:
#             return node
#         node = node.parent
#     return None
 
 
# def get_dynamic_filters(filter_category, products_qs):
#     """
#     Build the {spec_name: [values...]} dict used for the "available_filters"
#     response.
 
#     - If `filter_category` has an explicit `filterable_specs` allow-list,
#       only those spec names are considered (admin-curated).
#     - Otherwise every spec name present on the product set is considered
#       (zero-maintenance default -- new categories/specs just work).
 
#     Either way, a spec is only kept if it has 2+ distinct values among
#     the current products -- a spec where every product shares the same
#     single value can't actually filter anything, it's just clutter.
#     """
#     spec_qs = SpecificationItem.objects.filter(
#         group__product__in=products_qs.values("product")
#     ).exclude(name__iexact="brand")
 
#     if filter_category and filter_category.filterable_specs:
#         spec_qs = spec_qs.filter(name__in=filter_category.filterable_specs)
 
#     spec_items = spec_qs.values("name", "value").distinct()
 
#     grouped = {}
#     for item in spec_items:
#         grouped.setdefault(item["name"], set()).add(item["value"])
 
#     return {
#         name: sorted(values)
#         for name, values in grouped.items()
#         if len(values) > 1
#     }




# def build_category_path(category):
#     path = []
#     while category:
#         path.insert(0, category)
#         category = category.parent
#     return path




# def get_all_descendants(category):
#     descendants = []
#     for child in category.children.all():
#         descendants.append(child)
#         descendants.extend(get_all_descendants(child))
#     return descendants


from .models import SpecificationItem


def resolve_filter_category(category, by_id=None):
    """
    Walk up the category tree starting at `category` and return the
    first ancestor (or itself) that has an explicit `filterable_specs`
    list configured in the DB. Returns None if nothing in the chain has
    one configured -- caller should fall back to fully dynamic mode.

    `by_id` (optional): a preloaded {category_id: category_obj} dict so
    this walk hits zero DB queries instead of one query per level.
    """
    if by_id is None:
        from .models import Category
        by_id = {c.uid: c for c in Category.objects.all()}

    node = category
    while node:
        if node.filterable_specs:
            return node
        node = by_id.get(node.parent_id)
    return None


def get_dynamic_filters(filter_category, products_qs):
    """
    Build the {spec_name: [values...]} dict used for the "available_filters"
    response.

    - If `filter_category` has an explicit `filterable_specs` allow-list,
      only those spec names are considered (admin-curated).
    - Otherwise every spec name present on the product set is considered
      (zero-maintenance default -- new categories/specs just work).

    Either way, a spec is only kept if it has 2+ distinct values among
    the current products -- a spec where every product shares the same
    single value can't actually filter anything, it's just clutter.
    """
    spec_qs = SpecificationItem.objects.filter(
        group__product__in=products_qs.values("product")
    ).exclude(name__iexact="brand")

    if filter_category and filter_category.filterable_specs:
        spec_qs = spec_qs.filter(name__in=filter_category.filterable_specs)

    spec_items = spec_qs.values("name", "value").distinct()

    grouped = {}
    for item in spec_items:
        grouped.setdefault(item["name"], set()).add(item["value"])

    return {
        name: sorted(values)
        for name, values in grouped.items()
        if len(values) > 1
    }


def build_category_path(category):
    path = []
    while category:
        path.insert(0, category)
        category = category.parent
    return path


def get_all_descendants(category, children_map=None):
    """
    Returns every descendant of `category` at every depth.

    `children_map` (optional): a preloaded {parent_id: [child_objs]} dict
    so this walk hits zero DB queries instead of one query per node.
    """
    if children_map is None:
        from .models import Category
        all_categories = list(Category.objects.all())
        children_map = {}
        for c in all_categories:
            children_map.setdefault(c.parent_id, []).append(c)

    descendants = []
    for child in children_map.get(category.uid, []):
        descendants.append(child)
        descendants.extend(get_all_descendants(child, children_map))
    return descendants