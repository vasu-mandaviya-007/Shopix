# """
# python manage.py fix_category_tree

# Safe, idempotent fixup of the category tree:
#   1. Renames "Desktops & All-in-Ones" -> "Desktops & Monitors"
#   2. Reparents "Monitors" under it
#   3. Reparents "Networking" under "Laptops & Computers"
#   4. Fills in the currently-empty branches (Televisions, Audio Devices,
#      Cameras & Accessories, Gaming) with new L2/L3 leaf categories

# Nothing here touches "ACs" (0 products, but not electronics) -- that's a
# judgment call left to you; the command just prints a reminder about it.

# Every existing node referenced below is looked up by its exact uid (copied
# from your shell output), never by name -- so if a name was renamed or a row
# was deleted since then, this fails loudly instead of silently touching the
# wrong row. New categories are created with get_or_create-style checks keyed
# on (parent, name), so re-running this command is a no-op the second time.
# """
# from django.core.management.base import BaseCommand, CommandError
# from django.db import transaction
# from django.utils.text import slugify

# from categories.models import Category

# # --- anchor nodes: exact uids from your existing tree, do not guess these ---
# UID_LAPTOPS_AND_COMPUTERS = "de419af1-c879-450b-b6d5-f335e404cc4e"
# UID_DESKTOPS_AND_AIO = "f11f176c-29a8-4496-b128-9f2ea09b98b0"     # -> renamed
# UID_MONITORS = "df0ea6f9-3372-4380-a06d-56eed279b5c3"             # -> reparented
# UID_NETWORKING = "9ca96ab9-bbb5-41e2-bb9c-76a645a9645a"           # -> reparented
# UID_TELEVISIONS = "492b88e4-349f-4125-8434-72b6090b9b2c"
# UID_AUDIO_DEVICES = "92b8d191-26b2-453b-a504-b7c129c627a5"
# UID_CAMERAS_AND_ACCESSORIES = "d9afcac7-68a1-4516-85c6-6e7c86f02e98"
# UID_GAMING = "fc35b22b-1ba6-4569-8c50-75dc8fb52ddc"
# UID_ACS = "3e204914-d98e-4a86-a67b-ec947321bf1f"                  # flagged only


# class Command(BaseCommand):
#     help = "Fixes up the category tree: reparents Monitors/Networking, fills in empty electronics branches."

#     def handle(self, *args, **options):
#         with transaction.atomic():
#             self.stdout.write("Loading anchor categories...")
#             laptops_computers = self._get(UID_LAPTOPS_AND_COMPUTERS, "Laptops & Computers")
#             desktops_aio = self._get(UID_DESKTOPS_AND_AIO, "Desktops & All-in-Ones")
#             monitors = self._get(UID_MONITORS, "Monitors")
#             networking = self._get(UID_NETWORKING, "Networking")
#             televisions = self._get(UID_TELEVISIONS, "Televisions")
#             audio_devices = self._get(UID_AUDIO_DEVICES, "Audio Devices")
#             cameras_root = self._get(UID_CAMERAS_AND_ACCESSORIES, "Cameras & Accessories")
#             gaming = self._get(UID_GAMING, "Gaming")

#             # --- 1 & 2: rename Desktops & All-in-Ones, reparent Monitors under it ---
#             old_name = desktops_aio.name
#             desktops_aio.name = "Desktops & Monitors"
#             desktops_aio.slug = self._unique_slug(desktops_aio.name, exclude_pk=desktops_aio.pk)
#             desktops_aio.save()
#             self.stdout.write(self.style.SUCCESS(f"Renamed '{old_name}' -> '{desktops_aio.name}'"))

#             monitors.parent = desktops_aio
#             monitors.save()
#             self.stdout.write(self.style.SUCCESS("Reparented Monitors -> Desktops & Monitors"))

#             # --- 3: reparent Networking under Laptops & Computers ---
#             networking.parent = laptops_computers
#             networking.save()
#             self.stdout.write(self.style.SUCCESS("Reparented Networking -> Laptops & Computers"))

#             # --- 4: fill in empty branches ---
#             self._create_leaves(televisions, ["Smart TVs", "Standard TVs"])

#             headphones = self._get_or_create_child(audio_devices, "Headphones & Earphones")
#             self._create_leaves(headphones, ["Wired Headphones", "Wireless Headphones", "True Wireless Earbuds"])
#             speakers = self._get_or_create_child(audio_devices, "Speakers")
#             self._create_leaves(speakers, ["Bluetooth Speakers", "Smart Speakers"])

#             cameras = self._get_or_create_child(cameras_root, "Cameras")
#             self._create_leaves(cameras, ["DSLR Cameras", "Mirrorless Cameras", "Point & Shoot Cameras", "Action Cameras"])
#             camera_accessories = self._get_or_create_child(cameras_root, "Camera Accessories")
#             self._create_leaves(camera_accessories, ["Camera Lenses", "Tripods & Stands", "Camera Bags"])

#             gaming_accessories = self._get_or_create_child(gaming, "Gaming Accessories")
#             self._create_leaves(gaming_accessories, ["Gaming Controllers", "Gaming Headsets", "Gaming Chairs"])

#         self.stdout.write(self.style.WARNING(
#             "\nNOT touched: 'ACs' (uid %s) -- 0 products, but it's a home "
#             "appliance, not electronics. Decide manually: delete it, or "
#             "give it its own 'Home Appliances' top-level branch." % UID_ACS
#         ))
#         self.stdout.write(self.style.SUCCESS("\nDone."))

#     # ------------------------------------------------------------------
#     def _get(self, uid_str, expected_name):
#         try:
#             obj = Category.objects.get(uid=uid_str)
#         except Category.DoesNotExist:
#             raise CommandError(
#                 f"Category with uid={uid_str} (expected '{expected_name}') not found. "
#                 "It may have been renamed/deleted since this command was written -- "
#                 "stopping without changing anything."
#             )
#         return obj

#     def _unique_slug(self, name, exclude_pk=None):
#         base = slugify(name)
#         slug = base
#         counter = 1
#         qs = Category.objects.exclude(pk=exclude_pk) if exclude_pk else Category.objects.all()
#         while qs.filter(slug=slug).exists():
#             slug = f"{base}-{counter}"
#             counter += 1
#         return slug

#     def _get_or_create_child(self, parent, name):
#         """L2 grouping node under `parent` -- created only if missing."""
#         existing = Category.objects.filter(parent=parent, name=name).first()
#         if existing:
#             self.stdout.write(f"  (already exists) {parent.name} -> {name}")
#             return existing
#         slug = self._unique_slug(name)
#         child = Category.objects.create(parent=parent, name=name, slug=slug)
#         self.stdout.write(self.style.SUCCESS(f"  Created L2: {parent.name} -> {name}"))
#         return child

#     def _create_leaves(self, parent, names):
#         """L3 leaf nodes under `parent` -- each created only if missing."""
#         for name in names:
#             if Category.objects.filter(parent=parent, name=name).exists():
#                 self.stdout.write(f"    (already exists) {parent.name} -> {name}")
#                 continue
#             slug = self._unique_slug(name)
#             Category.objects.create(parent=parent, name=name, slug=slug)
#             self.stdout.write(self.style.SUCCESS(f"    Created leaf: {parent.name} -> {name}"))






"""
python manage.py fix_category_tree

Safe, idempotent fixup of the category tree:
  1. Renames "Desktops & All-in-Ones" -> "Desktops & Monitors"
  2. Reparents "Monitors" under it
  3. Reparents "Networking" under "Laptops & Computers"
  4. Fills in the currently-empty branches (Televisions, Audio Devices,
     Cameras & Accessories, Gaming) with new L2/L3 leaf categories
  5. Creates a new top-level "Home Appliances" branch and moves "ACs"
     into it (plus a couple of common siblings: Refrigerators, Washing
     Machines, Water Purifiers) — keeps it out of the electronics tree
     without deleting it.

Every existing node referenced below is looked up by its exact uid (copied
from your shell output), never by name -- so if a name was renamed or a row
was deleted since then, this fails loudly instead of silently touching the
wrong row. New categories are created with get_or_create-style checks keyed
on (parent, name), so re-running this command is a no-op the second time.
"""
from django.core.management.base import BaseCommand, CommandError
from django.db import transaction
from django.utils.text import slugify

from apps.categories.models import Category

# --- anchor nodes: exact uids from your existing tree, do not guess these ---
UID_LAPTOPS_AND_COMPUTERS = "de419af1-c879-450b-b6d5-f335e404cc4e"
UID_DESKTOPS_AND_AIO = "f11f176c-29a8-4496-b128-9f2ea09b98b0"     # -> renamed
UID_MONITORS = "df0ea6f9-3372-4380-a06d-56eed279b5c3"             # -> reparented
UID_NETWORKING = "9ca96ab9-bbb5-41e2-bb9c-76a645a9645a"           # -> reparented
UID_TELEVISIONS = "492b88e4-349f-4125-8434-72b6090b9b2c"
UID_AUDIO_DEVICES = "92b8d191-26b2-453b-a504-b7c129c627a5"
UID_CAMERAS_AND_ACCESSORIES = "d9afcac7-68a1-4516-85c6-6e7c86f02e98"
UID_GAMING = "fc35b22b-1ba6-4569-8c50-75dc8fb52ddc"
UID_ACS = "3e204914-d98e-4a86-a67b-ec947321bf1f"                  # flagged only


class Command(BaseCommand):
    help = "Fixes up the category tree: reparents Monitors/Networking, fills in empty electronics branches."

    def handle(self, *args, **options):
        with transaction.atomic():
            self.stdout.write("Loading anchor categories...")
            laptops_computers = self._get(UID_LAPTOPS_AND_COMPUTERS, "Laptops & Computers")
            desktops_aio = self._get(UID_DESKTOPS_AND_AIO, "Desktops & All-in-Ones")
            monitors = self._get(UID_MONITORS, "Monitors")
            networking = self._get(UID_NETWORKING, "Networking")
            televisions = self._get(UID_TELEVISIONS, "Televisions")
            audio_devices = self._get(UID_AUDIO_DEVICES, "Audio Devices")
            cameras_root = self._get(UID_CAMERAS_AND_ACCESSORIES, "Cameras & Accessories")
            gaming = self._get(UID_GAMING, "Gaming")

            # --- 1 & 2: rename Desktops & All-in-Ones, reparent Monitors under it ---
            old_name = desktops_aio.name
            desktops_aio.name = "Desktops & Monitors"
            desktops_aio.slug = self._unique_slug(desktops_aio.name, exclude_pk=desktops_aio.pk)
            desktops_aio.save()
            self.stdout.write(self.style.SUCCESS(f"Renamed '{old_name}' -> '{desktops_aio.name}'"))

            monitors.parent = desktops_aio
            monitors.save()
            self.stdout.write(self.style.SUCCESS("Reparented Monitors -> Desktops & Monitors"))

            # --- 3: reparent Networking under Laptops & Computers ---
            networking.parent = laptops_computers
            networking.save()
            self.stdout.write(self.style.SUCCESS("Reparented Networking -> Laptops & Computers"))

            # --- 4: fill in empty branches ---
            self._create_leaves(televisions, ["Smart TVs", "Standard TVs"])

            headphones = self._get_or_create_child(audio_devices, "Headphones & Earphones")
            self._create_leaves(headphones, ["Wired Headphones", "Wireless Headphones", "True Wireless Earbuds"])
            speakers = self._get_or_create_child(audio_devices, "Speakers")
            self._create_leaves(speakers, ["Bluetooth Speakers", "Smart Speakers"])

            cameras = self._get_or_create_child(cameras_root, "Cameras")
            self._create_leaves(cameras, ["DSLR Cameras", "Mirrorless Cameras", "Point & Shoot Cameras", "Action Cameras"])
            camera_accessories = self._get_or_create_child(cameras_root, "Camera Accessories")
            self._create_leaves(camera_accessories, ["Camera Lenses", "Tripods & Stands", "Camera Bags"])

            gaming_accessories = self._get_or_create_child(gaming, "Gaming Accessories")
            self._create_leaves(gaming_accessories, ["Gaming Controllers", "Gaming Headsets", "Gaming Chairs"])

            # --- 5: give ACs its own Home Appliances branch instead of ---
            # sitting alone at the top level, mixed in with electronics.
            acs = self._get(UID_ACS, "ACs")
            home_appliances = self._get_or_create_child(None, "Home Appliances")
            acs.parent = home_appliances
            acs.save()
            self.stdout.write(self.style.SUCCESS("Reparented ACs -> Home Appliances"))

            # A couple of common siblings so the branch isn't just one lonely
            # category — delete any of these later in the admin if you don't
            # actually plan to sell them, zero risk since nothing has
            # products attached.
            self._create_leaves(home_appliances, ["Refrigerators", "Washing Machines", "Water Purifiers"])

        self.stdout.write(self.style.SUCCESS("\nDone."))

    # ------------------------------------------------------------------
    def _get(self, uid_str, expected_name):
        try:
            obj = Category.objects.get(uid=uid_str)
        except Category.DoesNotExist:
            raise CommandError(
                f"Category with uid={uid_str} (expected '{expected_name}') not found. "
                "It may have been renamed/deleted since this command was written -- "
                "stopping without changing anything."
            )
        return obj

    def _unique_slug(self, name, exclude_pk=None):
        base = slugify(name)
        slug = base
        counter = 1
        qs = Category.objects.exclude(pk=exclude_pk) if exclude_pk else Category.objects.all()
        while qs.filter(slug=slug).exists():
            slug = f"{base}-{counter}"
            counter += 1
        return slug

    def _get_or_create_child(self, parent, name):
        """L2 grouping node under `parent` (or a new top-level node if
        parent is None) -- created only if missing."""
        parent_label = parent.name if parent else "(top level)"
        existing = Category.objects.filter(parent=parent, name=name).first()
        if existing:
            self.stdout.write(f"  (already exists) {parent_label} -> {name}")
            return existing
        slug = self._unique_slug(name)
        child = Category.objects.create(parent=parent, name=name, slug=slug)
        self.stdout.write(self.style.SUCCESS(f"  Created: {parent_label} -> {name}"))
        return child

    def _create_leaves(self, parent, names):
        """L3 leaf nodes under `parent` -- each created only if missing."""
        for name in names:
            if Category.objects.filter(parent=parent, name=name).exists():
                self.stdout.write(f"    (already exists) {parent.name} -> {name}")
                continue
            slug = self._unique_slug(name)
            Category.objects.create(parent=parent, name=name, slug=slug)
            self.stdout.write(self.style.SUCCESS(f"    Created leaf: {parent.name} -> {name}"))