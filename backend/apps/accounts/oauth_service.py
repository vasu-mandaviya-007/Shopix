from django.contrib.auth.models import User
from django.contrib.auth.models import update_last_login
from .models import Profile
import cloudinary.uploader


def _split_name(full_name: str):
    if not full_name:
        return "", ""
    parts = full_name.strip().split(" ", 1)
    first = parts[0]
    last = parts[1] if len(parts) > 1 else ""
    return first, last


def get_or_create_google_user(user_info: dict):
    email = user_info.get("email")
    if not email:
        raise ValueError("Google account has no email")

    first_name = user_info.get("given_name", "")
    last_name = user_info.get("family_name", "")
    picture_url = user_info.get("picture", "")
    is_verified = user_info.get("verified_email", False)

    user, created = User.objects.get_or_create(email=email, username=email)

    if created:
        user.first_name = first_name[:30]
        user.last_name = last_name[:150]
        user.set_unusable_password()
        user.save()

    profile, _ = Profile.objects.get_or_create(user=user)

    if is_verified:
        profile.email_verified = True

    if created:
        profile.auth_provider = "google"

    if picture_url and not profile.profile_pic:
        try:
            upload_result = cloudinary.uploader.upload(
                picture_url, folder="ecommerce/profile_pics"
            )
            profile.profile_pic = upload_result["public_id"]
        except Exception as e:
            print("Error while saving Google profile picture:", e)

    profile.save()

    update_last_login(None, user)

    return user, created


def get_or_create_github_user(user_info: dict):
    email = user_info.get("email")
    if not email:
        raise ValueError("GitHub account has no public or accessible email")

    full_name = user_info.get("name") or ""
    first_name, last_name = _split_name(full_name)
    picture_url = user_info.get("avatar_url", "")

    user, created = User.objects.get_or_create(email=email, username=email)

    if created:
        user.first_name = first_name[:30]
        user.last_name = last_name[:150]
        user.set_unusable_password()
        user.save()

    profile, _ = Profile.objects.get_or_create(user=user)

    profile.email_verified = True

    if created:
        profile.auth_provider = "github"

    if picture_url and not profile.profile_pic:
        try:
            upload_result = cloudinary.uploader.upload(
                picture_url, folder="ecommerce/profile_pics"
            )
            profile.profile_pic = upload_result["public_id"]
        except Exception as e:
            print("Error while saving GitHub profile picture:", e)

    profile.save()

    update_last_login(None, user)

    return user, created