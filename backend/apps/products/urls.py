from django.urls import path, include
from .views import *

from .admin_views import generate_ai_description, product_dropdown_list, add_product_data, add_brand
from .scrapers import scrape_and_create_product, scrape_and_create_variant

app_name = "products"  
 
urlpatterns = [
    path("homepage/", get_homepage_data),

    # Home page data URLs
    path("banners/", get_banner_data), 
    path("deals-of-the-day/", get_deals_of_the_day), 
    path("brands/",get_brands),
    path('<str:product_id>/reviews/', product_reviews, name='product-reviews'),

    path('generate-description/', generate_ai_description, name='ai_description'),

    path("<str:slug>/", get_product_detail),
    path('detail/<slug:slug>/related/', get_related_products, name='related-products'),

    path("",get_product_listing),
    path("category/<str:slug>", get_product_listing, name="categories"),
    

    # Scape Product URLs
    path("admin/products/dropdown/", product_dropdown_list),
    path("admin/add-product-data/", add_product_data),
    path("admin/add-brand/", add_brand),
    path("admin/scrape-variant/", scrape_and_create_variant),
    path("admin/scrape-product/", scrape_and_create_product),
]
