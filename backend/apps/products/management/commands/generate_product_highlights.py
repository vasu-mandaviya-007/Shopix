# # File location: products/management/commands/generate_product_highlights.py
# #
# # Django needs an __init__.py in both products/management/ and
# # products/management/commands/ (empty files are fine) for this to be
# # discovered as a management command.

# import json
# import time

# from django.core.management.base import BaseCommand
# from django.conf import settings
# from google import genai

# from apps.products.models import Product, ProductHighlight


# class Command(BaseCommand):
#     help = "Auto-generate marketing highlight bullets for products, using Gemini -- based on each product's actual title/brand/category/specifications so the output is grounded in real data, not invented."

#     def add_arguments(self, parser):
#         parser.add_argument(
#             '--all', action='store_true',
#             help="Regenerate for ALL products, even ones that already have highlights (existing ones get replaced). Without this flag, only products with zero highlights are processed."
#         )
#         parser.add_argument(
#             '--limit', type=int, default=None,
#             help="Only process this many products. Use this for a small test run first before running on your whole catalog."
#         )
#         parser.add_argument(
#             '--sleep', type=float, default=1.0,
#             help="Seconds to pause between API calls (default 1s) -- keeps you comfortably under Gemini's rate limits across a large catalog."
#         )

#     def handle(self, *args, **options):
#         client = genai.Client(api_key=settings.GEMINI_API_KEY)

#         products = Product.objects.all()
#         if not options['all']:
#             # Only products with no ProductHighlight rows at all.
#             products = products.filter(highlights__isnull=True).distinct()

#         if options['limit']:
#             products = products[:options['limit']]

#         total = products.count()
#         self.stdout.write(f"Generating highlights for {total} product(s)...\n")

#         success, failed = 0, 0

#         for i, product in enumerate(products, start=1):
#             try:
#                 bullets = self._generate_highlights(client, product)

#                 if not bullets:
#                     self.stdout.write(self.style.WARNING(
#                         f"[{i}/{total}] {product.title}: model returned nothing usable, skipped"
#                     ))
#                     failed += 1
#                     continue

#                 if options['all']:
#                     product.highlights.all().delete()

#                 ProductHighlight.objects.bulk_create([
#                     ProductHighlight(product=product, text=text, order=idx)
#                     for idx, text in enumerate(bullets)
#                 ])

#                 self.stdout.write(self.style.SUCCESS(
#                     f"[{i}/{total}] {product.title}: added {len(bullets)} highlights"
#                 ))
#                 success += 1

#             except Exception as e:
#                 self.stdout.write(self.style.ERROR(f"[{i}/{total}] {product.title}: failed -- {e}"))
#                 failed += 1

#             time.sleep(options['sleep'])

#         self.stdout.write(self.style.SUCCESS(f"\nDone. {success} succeeded, {failed} failed/skipped."))

#     def _generate_highlights(self, client, product):
#         # Feed Gemini the product's real specs so it writes bullets
#         # grounded in actual data rather than generic invented claims.
#         spec_lines = []
#         for group in product.spec_groups.all():
#             for item in group.spec_items.all():
#                 spec_lines.append(f"{item.name}: {item.value}")
#         spec_text = "\n".join(spec_lines[:20])  # cap so the prompt stays a reasonable size

#         brand_name = product.brand.name if product.brand else "Unknown"
#         category_name = product.primary_category.name if product.primary_category else "Unknown"

#         prompt = f"""You are writing short marketing highlight bullets for an e-commerce product page,
# in the exact style Flipkart/Amazon use directly under a product title (e.g. "108MP Quad Camera",
# "5000mAh Battery with 25W Fast Charging", "6.7 inch Super AMOLED Display").

# Product: {product.title}
# Brand: {brand_name}
# Category: {category_name}

# Known specifications:
# {spec_text if spec_text else "None provided -- only use general knowledge of this exact product if you are confident about it, otherwise write bullets that are generically true for this category without inventing specific numbers."}

# Write 4 to 6 short highlight bullets. Rules:
# - Each bullet is a short phrase, under 60 characters, not a full sentence.
# - Specific and factual -- no fluff words like "amazing", "incredible", "best".
# - Do NOT repeat the product name.
# - Do NOT include Color, RAM, or Storage -- those are already shown elsewhere on the page.

# Return ONLY a raw JSON array of strings, nothing else. No markdown, no backticks, no explanation.
# Example format: ["50MP Triple Camera", "5000mAh Battery", "120Hz AMOLED Display"]"""

#         response = client.models.generate_content(
#             model="gemini-2.5-flash", contents=prompt
#         )

#         clean_text = response.text.strip().replace("`", "")
#         if clean_text.lower().startswith("json"):
#             clean_text = clean_text[4:].strip()

#         try:
#             bullets = json.loads(clean_text)
#         except json.JSONDecodeError:
#             return []

#         if not isinstance(bullets, list):
#             return []

#         return [str(b).strip() for b in bullets if str(b).strip()][:6]












# File location: products/management/commands/generate_product_highlights.py
#
# Django needs an __init__.py in both products/management/ and
# products/management/commands/ (empty files are fine) for this to be
# discovered as a management command.

import json
import time

from django.core.management.base import BaseCommand
from django.conf import settings
from google import genai

from apps.products.models import Product, ProductHighlight


class Command(BaseCommand):
    help = "Auto-generate marketing highlight bullets for products, using Gemini -- based on each product's actual title/brand/category/specifications so the output is grounded in real data, not invented."

    def add_arguments(self, parser):
        parser.add_argument(
            '--all', action='store_true',
            help="Regenerate for ALL products, even ones that already have highlights (existing ones get replaced). Without this flag, only products with zero highlights are processed."
        )
        parser.add_argument(
            '--limit', type=int, default=None,
            help="Only process this many products. Use this for a small test run first before running on your whole catalog."
        )
        parser.add_argument(
            '--sleep', type=float, default=1.0,
            help="Seconds to pause between API calls (default 1s) -- keeps you comfortably under Gemini's rate limits across a large catalog."
        )

    def handle(self, *args, **options):
        client = genai.Client(api_key=settings.GEMINI_API_KEY)

        products = Product.objects.all()
        if not options['all']:
            # Only products with no ProductHighlight rows at all.
            products = products.filter(highlights__isnull=True).distinct()

        if options['limit']:
            products = products[:options['limit']]

        total = products.count()
        self.stdout.write(f"Generating highlights for {total} product(s)...\n")

        success, failed = 0, 0

        for i, product in enumerate(products, start=1):
            try:
                bullets = self._generate_highlights(client, product)

                if not bullets:
                    self.stdout.write(self.style.WARNING(
                        f"[{i}/{total}] {product.title}: model returned nothing usable, skipped"
                    ))
                    failed += 1
                    continue

                if options['all']:
                    product.highlights.all().delete()

                ProductHighlight.objects.bulk_create([
                    ProductHighlight(
                        product=product,
                        icon=item['icon'],
                        spec_label=item['spec_label'],
                        benefit_text=item['benefit_text'],
                        order=idx,
                    )
                    for idx, item in enumerate(bullets)
                ])

                self.stdout.write(self.style.SUCCESS(
                    f"[{i}/{total}] {product.title}: added {len(bullets)} highlights"
                ))
                success += 1

            except Exception as e:
                self.stdout.write(self.style.ERROR(f"[{i}/{total}] {product.title}: failed -- {e}"))
                failed += 1

            time.sleep(options['sleep'])

        self.stdout.write(self.style.SUCCESS(f"\nDone. {success} succeeded, {failed} failed/skipped."))

    def _generate_highlights(self, client, product):
        # Feed Gemini the product's real specs so it writes bullets
        # grounded in actual data rather than generic invented claims.
        spec_lines = []
        for group in product.spec_groups.all():
            for item in group.spec_items.all():
                spec_lines.append(f"{item.name}: {item.value}")
        spec_text = "\n".join(spec_lines[:20])  # cap so the prompt stays a reasonable size

        brand_name = product.brand.name if product.brand else "Unknown"
        category_name = product.primary_category.name if product.primary_category else "Unknown"

        prompt = f"""You are writing product highlight cards for an e-commerce product page,
in the exact style Flipkart/Amazon use directly under a product title. Each highlight has
THREE parts: an icon type, a short factual spec line, and a short benefit line.

Examples of the exact style:
- icon: "storage", spec_label: "256 GB ROM", benefit_text: "Store upto 6000 photos"
- icon: "processor", spec_label: "A18 Pro Chip, 6 Core Processor", benefit_text: "Superfast Multitasking. Extensive Gaming"
- icon: "camera", spec_label: "48MP + 48MP + 12MP Rear Camera", benefit_text: "DSLR Like Pictures & Great Zoom"
- icon: "battery", spec_label: "3582 mAh Battery", benefit_text: "Charging that can last up to 2 days"

Product: {product.title}
Brand: {brand_name}
Category: {category_name}

Known specifications:
{spec_text if spec_text else "None provided -- only use general knowledge of this exact product if you are confident about it, otherwise write generically accurate highlights for this category without inventing specific numbers."}

Write 4 to 6 highlight cards. Rules:
- icon must be one of exactly: "processor", "camera", "front_camera", "display", "battery", "generic"
  (do NOT use "ram" or "storage" here -- those are generated separately from variant data)
- spec_label: short factual phrase, under 60 characters, e.g. "108MP Quad Camera"
- benefit_text: short benefit phrase, under 60 characters, no fluff words like "amazing"/"best"
- Do NOT repeat the product name
- Do NOT include RAM, Storage, or Color highlights -- those are shown separately

Return ONLY a raw JSON array of objects, nothing else. No markdown, no backticks, no explanation.
Example format:
[{{"icon": "camera", "spec_label": "50MP Triple Camera", "benefit_text": "Stunning Low-Light Shots"}}]"""

        response = client.models.generate_content(
            model="gemini-2.5-flash", contents=prompt
        )

        clean_text = response.text.strip().replace("`", "")
        if clean_text.lower().startswith("json"):
            clean_text = clean_text[4:].strip()

        try:
            items = json.loads(clean_text)
        except json.JSONDecodeError:
            return []

        if not isinstance(items, list):
            return []

        valid_icons = {"processor", "camera", "front_camera", "display", "battery", "generic"}
        cleaned = []
        for item in items:
            if not isinstance(item, dict):
                continue
            spec_label = str(item.get("spec_label", "")).strip()
            benefit_text = str(item.get("benefit_text", "")).strip()
            icon = item.get("icon") if item.get("icon") in valid_icons else "generic"
            if spec_label and benefit_text:
                cleaned.append({"icon": icon, "spec_label": spec_label, "benefit_text": benefit_text})

        return cleaned[:6]