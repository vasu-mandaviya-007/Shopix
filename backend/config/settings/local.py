"""
LOCAL / DEVELOPMENT SETTINGS
Run karne ke liye: DJANGO_SETTINGS_MODULE=config.settings.local
(.env file mein set kar sakte ho, ya manage.py mein default rakho)
"""

from decouple import config, Csv
from .base import *  # noqa
import dj_database_url


DEBUG = True

ALLOWED_HOSTS = config("ALLOWED_HOSTS", default="127.0.0.1,localhost", cast=Csv())

INSTALLED_APPS += [
    "django_browser_reload",
]

MIDDLEWARE += [
    "django_browser_reload.middleware.BrowserReloadMiddleware",
]

# ==============================================================================
# DATABASE — local Postgres
# ==============================================================================
# DATABASES = {
#     "default": {
#         "ENGINE": "django.db.backends.postgresql",
#         "NAME": config("DB_NAME", default="ecomm_project"),
#         "USER": config("DB_USER", default="ecommerce_admin"),
#         "PASSWORD": config("DB_PASSWORD"), 
#         "HOST": config("DB_HOST", default="localhost"),
#         "PORT": config("DB_PORT", default="5432"),
#     }
# }

DATABASES = {
    "default": dj_database_url.config(
        default=config("DATABASE_URL"),
        conn_max_age=600,
        conn_health_checks=True,
    )
}

# ==============================================================================
# COOKIES — local HTTP pe Secure=True kaam nahi karega
# ==============================================================================
COOKIE_SECURE = False
COOKIE_SAMESITE = "Lax"

# ==============================================================================
# EMAIL — local dev mein terminal pe print karna best hai (real email na bheje)
# Agar real email test karni ho to neeCHE ka SMTP block uncomment karo
# ==============================================================================
EMAIL_BACKEND = "django.core.mail.backends.console.EmailBackend"

# Real SMTP se test karna ho to (credentials .env se aayenge):
EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
EMAIL_HOST = "smtp.gmail.com"
EMAIL_PORT = 587
EMAIL_USE_TLS = True
EMAIL_HOST_USER = config("EMAIL_HOST_USER")
EMAIL_HOST_PASSWORD = config("EMAIL_HOST_PASSWORD")