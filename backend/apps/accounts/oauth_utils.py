import requests
from urllib.parse import urlencode
from django.conf import settings


class GoogleOAuth:
    AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
    TOKEN_URL = "https://oauth2.googleapis.com/token"
    USERINFO_URL = "https://www.googleapis.com/oauth2/v2/userinfo"

    @staticmethod
    def get_auth_url(state: str) -> str:
        params = {
            "client_id": settings.GOOGLE_CLIENT_ID,
            "redirect_uri": settings.GOOGLE_REDIRECT_URI,
            "response_type": "code",
            "scope": "openid email profile",
            "access_type": "offline",
            "prompt": "consent",
            "state": state,
        }
        return f"{GoogleOAuth.AUTH_URL}?{urlencode(params)}"

    @staticmethod
    def exchange_code_for_token(code: str) -> dict:
        data = {
            "code": code,
            "client_id": settings.GOOGLE_CLIENT_ID,
            "client_secret": settings.GOOGLE_CLIENT_SECRET,
            "redirect_uri": settings.GOOGLE_REDIRECT_URI,
            "grant_type": "authorization_code",
        }
        response = requests.post(GoogleOAuth.TOKEN_URL, data=data, timeout=10)
        response.raise_for_status()
        return response.json()

    @staticmethod
    def get_user_info(access_token: str) -> dict:
        headers = {"Authorization": f"Bearer {access_token}"}
        response = requests.get(GoogleOAuth.USERINFO_URL, headers=headers, timeout=10)
        response.raise_for_status()
        return response.json()


class GitHubOAuth:
    AUTH_URL = "https://github.com/login/oauth/authorize"
    TOKEN_URL = "https://github.com/login/oauth/access_token"
    USERINFO_URL = "https://api.github.com/user"
    USER_EMAILS_URL = "https://api.github.com/user/emails"

    @staticmethod
    def get_auth_url(state: str) -> str:
        params = {
            "client_id": settings.GITHUB_CLIENT_ID,
            "redirect_uri": settings.GITHUB_REDIRECT_URI,
            "scope": "read:user user:email",
            "state": state,
        }
        return f"{GitHubOAuth.AUTH_URL}?{urlencode(params)}"

    @staticmethod
    def exchange_code_for_token(code: str) -> dict:
        data = {
            "code": code,
            "client_id": settings.GITHUB_CLIENT_ID,
            "client_secret": settings.GITHUB_CLIENT_SECRET,
            "redirect_uri": settings.GITHUB_REDIRECT_URI,
        }
        headers = {"Accept": "application/json"}
        response = requests.post(GitHubOAuth.TOKEN_URL, data=data, headers=headers, timeout=10)
        response.raise_for_status()
        return response.json()

    @staticmethod
    def get_user_info(access_token: str) -> dict:
        headers = {
            "Authorization": f"Bearer {access_token}",
            "Accept": "application/vnd.github+json",
        }
        user_resp = requests.get(GitHubOAuth.USERINFO_URL, headers=headers, timeout=10)
        user_resp.raise_for_status()
        user_data = user_resp.json()

        # GitHub email profile me private ho sakta hai, isliye alag endpoint se lena padta hai
        email = user_data.get("email")
        if not email:
            emails_resp = requests.get(GitHubOAuth.USER_EMAILS_URL, headers=headers, timeout=10)
            emails_resp.raise_for_status()
            emails = emails_resp.json()
            primary = next((e for e in emails if e.get("primary")), None)
            email = primary["email"] if primary else (emails[0]["email"] if emails else None)

        user_data["email"] = email
        return user_data