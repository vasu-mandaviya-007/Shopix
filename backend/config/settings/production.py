"""
PRODUCTION SETTINGS
Run karne ke liye: DJANGO_SETTINGS_MODULE=config.settings.production
Server/hosting platform (Render, Railway, VPS, etc.) ke environment
variables mein sab kuch set hona chahiye — koi bhi secret yahan hardcode na karein.
"""

import dj_database_url
from decouple import config, Csv
from .base import *  # noqa

DEBUG = False

ALLOWED_HOSTS = config("ALLOWED_HOSTS", cast=Csv())

# ==============================================================================
# DATABASE — hosted Postgres (Neon / Railway / RDS etc.)
# ==============================================================================
DATABASES = {
    "default": dj_database_url.config(
        default=config("DATABASE_URL"),
        conn_max_age=600,
        conn_health_checks=True,
    )
}

# ==============================================================================
# SECURITY — production mein ye sab ON hone chahiye
# ==============================================================================
SECURE_SSL_REDIRECT = True
SESSION_COOKIE_SECURE = True
CSRF_COOKIE_SECURE = True
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
X_FRAME_OPTIONS = "DENY"

# ==============================================================================
# COOKIES — cross-site cookies ke liye SameSite=None + Secure=True zaroori hai
# ==============================================================================
COOKIE_SECURE = True
COOKIE_SAMESITE = "None"

# ==============================================================================
# EMAIL — Brevo/Resend jaisi transactional service use karna behtar hai,
# lekin agar Gmail SMTP hi use karna hai to app password env se aana chahiye
# ==============================================================================
EMAIL_BACKEND = "django.core.mail.backends.smtp.EmailBackend"
EMAIL_HOST = config("EMAIL_HOST", default="smtp.gmail.com")
EMAIL_PORT = config("EMAIL_PORT", default=587, cast=int)
EMAIL_USE_TLS = config("EMAIL_USE_TLS", default=True, cast=bool)
EMAIL_HOST_USER = config("EMAIL_HOST_USER")
EMAIL_HOST_PASSWORD = config("EMAIL_HOST_PASSWORD")

# ==============================================================================
# LOGGING — production mein errors ko capture karna zaroori hai
# ==============================================================================
LOGGING = {
    "version": 1,
    "disable_existing_loggers": False,
    "handlers": {
        "console": {
            "class": "logging.StreamHandler",
        },
    },
    "root": {
        "handlers": ["console"],
        "level": "INFO",
    },
}