from rest_framework.response import Response
from rest_framework.decorators import APIView
from rest_framework import status
from .models import EmailOTP, Profile
from .utils import send_otp_email
import random
import logging
from django.core.validators import validate_email
from django.core.exceptions import ValidationError
from django.contrib.auth.models import User
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import AllowAny, IsAuthenticated
from django.core.validators import validate_email

from django.db import transaction
from django.conf import settings
from apps.accounts.serializers import ProfileSerializer
from django.contrib.auth.models import update_last_login
from requests.exceptions import RequestException
from .cookie_utils import set_auth_cookies

from .cookie_utils import clear_auth_cookies
from rest_framework_simplejwt.exceptions import TokenError

from rest_framework import generics



logger = logging.getLogger(__name__)

class SendEmailOTP(APIView):
 
    def post(self, request):
        email = request.data.get("email")
 
        if not email:
            return Response({"error": "Please enter your email"}, status=400)
 
        otp = str(random.randint(100000, 999999))
 
        try:
            EmailOTP.objects.filter(email=email).delete()
            EmailOTP.objects.create(email=email, otp=otp)
        except Exception as e:
            logger.error(f"DB error while creating OTP for {email}: {e}")
            return Response({"error": "Something went wrong. Please try again."}, status=500)
 
        try:
            send_otp_email(email, otp)
        except RequestException as e:
            logger.error(f"Email sending failed for {email}: {e}")
            return Response(
                {"error": "Could not send OTP email. Please try again in a moment."},
                status=502 
            )
        except Exception as e:
            logger.error(f"Unexpected error sending OTP email for {email}: {e}")
            print(f"OTP - {otp} send to the your email - {email}")
            return Response({"message": "Internal Server Error"})
 
        return Response({"message": "OTP sent to email"})
    
    

class VerifyEmailOTP(APIView):

    def post(self, request):    

        try:

            with transaction.atomic():

                email = request.data.get("email")
                otp = request.data.get("otp")

                if not email:
                    return Response(
                        {"error": "Please Enter Your Email"},
                        status=status.HTTP_400_BAD_REQUEST,
                    )

                if not otp:
                    return Response(
                        {"error": "Please Enter OTP"},
                        status=status.HTTP_400_BAD_REQUEST,
                    )

                try:
                    validate_email(email)
                except ValidationError:
                    return Response(
                        {"error": "Invalid Email"}, status=status.HTTP_400_BAD_REQUEST
                    )

                otp_obj = EmailOTP.objects.get(email=email, otp=otp)

                if otp_obj.is_expired():
                    return Response(
                        {"error": "OTP Expired"}, status=status.HTTP_400_BAD_REQUEST
                    )

                user, created = User.objects.get_or_create(email=email, username=email)

                if created:
                    profile, _ = Profile.objects.get_or_create(user=user)
                else : 
                    profile = user.profile 

                profile.email_verified = True
                profile.save()

                update_last_login(None, user)

                refresh = RefreshToken.for_user(user)
                otp_obj.delete()

                response = Response(
                    {
                        "message": "Register Successfully" if created else "Login Successfully",
                        "user": ProfileSerializer(profile).data,
                    }
                )
                response = set_auth_cookies(response,str(refresh.access_token), str(refresh)) 
                return response

        except EmailOTP.DoesNotExist:
            return Response(
                {"error": "Invalid OTP"},
                status=status.HTTP_400_BAD_REQUEST,
            )
        except Exception as e:

            print(e)
            return Response(
                {"error": "Internal Server Error"},
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )



class LogoutView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        refresh_token = request.COOKIES.get(settings.REFRESH_COOKIE_NAME)
        try:
            if refresh_token:
                token = RefreshToken(refresh_token)
        except TokenError:
            pass

        response = Response({"message": "Logged out successfully"})
        response = clear_auth_cookies(response)
        return response


from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.exceptions import TokenError, InvalidToken


class CookieTokenRefreshView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        refresh_token = request.COOKIES.get(settings.REFRESH_COOKIE_NAME)
        if not refresh_token:
            return Response({"error": "Refresh token missing"}, status=401)

        try:
            refresh = RefreshToken(refresh_token) 
            new_access = str(refresh.access_token)
        except TokenError:
            return Response({"error": "Invalid or expired refresh token"}, status=401)

        response = Response({"message": "Token refreshed"})
        response.set_cookie(
            key=settings.ACCESS_COOKIE_NAME,
            value=new_access,
            httponly=True,
            secure=settings.COOKIE_SECURE,
            samesite=settings.COOKIE_SAMESITE,
            max_age=settings.ACCESS_TOKEN_LIFETIME_MINUTES * 60,
            path="/",
        )
        return response
 

 
class UserProfileView(generics.RetrieveUpdateAPIView): 
    serializer_class = ProfileSerializer
    permission_classes = [IsAuthenticated]

    def get_object(self): 
        user = self.request.user

        profile, created = Profile.objects.get_or_create(user=user)

        # time.sleep(5)

        return profile
