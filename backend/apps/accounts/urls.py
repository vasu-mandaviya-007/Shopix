from django.urls import path
from .views import SendEmailOTP, VerifyEmailOTP, UserProfileView
from apps.accounts.views import CookieTokenRefreshView, LogoutView
from .oauth_views import (
    GoogleLoginView,
    GoogleCallbackView,
    GitHubLoginView,
    GitHubCallbackView,
) 


urlpatterns = [

    path("send-otp/", SendEmailOTP.as_view()),
    path("verify-otp/", VerifyEmailOTP.as_view()),
    path("profile/", UserProfileView.as_view(), name="user-profile"),

    path("logout/", LogoutView.as_view(), name="logout"),
    path("token/refresh/", CookieTokenRefreshView.as_view(), name="token_refresh"),

    path("google/", GoogleLoginView.as_view(), name="google_login"),
    path("google/callback/", GoogleCallbackView.as_view(), name="google_callback"),
    path("github/", GitHubLoginView.as_view(), name="github_login"),
    path("github/callback/", GitHubCallbackView.as_view(), name="github_callback"),

]
