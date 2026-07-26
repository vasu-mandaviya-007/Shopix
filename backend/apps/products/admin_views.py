import json
from google import genai

from django.views.decorators.csrf import csrf_exempt
from rest_framework.decorators import api_view, permission_classes

from rest_framework.permissions import IsAdminUser

from rest_framework.response import Response
from django.http import JsonResponse
from django.conf import settings
from django.utils.text import slugify

from apps.categories.models import Category
from .models import Product, Brand

from .serializers import BrandSerializer

@csrf_exempt
@permission_classes ([IsAdminUser])
def generate_ai_description(request):
    if request.method == "POST":
        try:

            data = json.loads(request.body)

            title = data.get("title", "")

            if not title:
                return JsonResponse({"error": "Title is required"}, status=400)

            client = genai.Client(api_key=settings.GEMINI_API_KEY)

            prompt = f"""Write a highly engaging and professional e-commerce product description for '{title}'. 

            Follow this EXACT visual formatting and spacing style:
            1. Use <strong>[Catchy Heading]</strong> for the section title.
            2. Put EXACTLY <br/> <br/> after the heading.
            3. Write a 2-3 sentence engaging paragraph explaining the feature and benefit.
            4. Put EXACTLY <br/> <br/> <br/> after the paragraph to create a large visual gap before the next heading.
            5. Create 4 to 5 such sections. Do NOT use bullet points (<ul> or <li>).

            IMPORTANT: Do NOT use markdown blocks like ```html. Return only the raw HTML text."""

            response = client.models.generate_content(
                model="gemini-2.5-flash", contents=prompt
            )

            # 🧹 THE ULTIMATE CLEANUP
            clean_text = response.text.strip()

            # 🌟 NAYA FIX: Text mein jahan bhi single (`) ya triple (```) backtick ho, usko gayab kar do!
            clean_text = clean_text.replace("`", "")

            # Agar text "html" se shuru ho raha hai toh usko bhi hata do
            if clean_text.lower().startswith("html"):
                clean_text = clean_text[4:].strip()

            # Ab ekdum saaf aur pure text frontend ko bhejo
            return JsonResponse({"description": clean_text})

        except Exception as e:
            print(e)
            return JsonResponse({"error": str(e)}, status=500)

    return JsonResponse({"error": "Invalid request"}, status=400)






@api_view(["GET"])
def product_dropdown_list(request):
    products = Product.objects.filter(is_active=True).order_by("-uid")

    return Response([{"id": p.uid, "title": p.title} for p in products])




@api_view(["POST"])
def add_brand(request):

    try:

        brand_name = request.data.get("brand")

        if not brand_name:
            return Response({"error": "Brand name required"}, status=400)

        brand_name = brand_name.strip().capitalize()

        # ✅ Proper existence check
        if Brand.objects.filter(name__iexact=brand_name).exists():
            return Response({"error": "Brand already exists"}, status=400)

        slug = slugify(brand_name)

        brand = Brand.objects.create(name=brand_name, slug=slug)

        return Response(
            {
                "message": "Brand added successfully",
                "brand": BrandSerializer(brand).data,
            },
            status=201,
        )

    except Exception as e:

        return Response({"error": "Brand Saved Failed"})




@api_view(["GET"])
def add_product_data(request):

    categories = Category.objects.filter().order_by("-uid")

    all_category = []
    for c in categories:
        all_category.append({"id": c.uid, "name": c.get_full_name()})

    brands = Brand.objects.all()

    return Response(
        {"category": all_category, "brands": BrandSerializer(brands, many=True).data}
    )






