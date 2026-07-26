
import requests
from django.conf import settings
from django.template.loader import render_to_string

def send_otp_email(email, otp): 
    """
    Sends OTP email via Brevo's HTTP API (port 443) instead of Django's
    SMTP backend, because Render's free tier blocks outbound SMTP ports
    (25, 465, 587).
    """
    subject = "Your Login OTP"

    html_content = render_to_string("email/otp_send_email.html", {
        'otp': otp,
        'project_name': "Shopix"
    })

    response = requests.post(
        "https://api.brevo.com/v3/smtp/email",
        headers={
            "api-key": settings.BREVO_API_KEY,
            "Content-Type": "application/json",
            "Accept": "application/json",
        },
        json={
            "sender": {
                "name": "Shopix",
                "email": settings.EMAIL_HOST_USER,  # Brevo-verified sender email
            },
            "to": [{"email": email}],
            "subject": subject,
            "htmlContent": html_content,
        },
        timeout=10,
    )

    # raise_for_status() will throw requests.HTTPError if Brevo returns
    # a 4xx/5xx (e.g. bad API key, unverified sender) — caller can catch this
    response.raise_for_status()








# from django.core.mail import send_mail,EmailMultiAlternatives
# from django.conf import settings
# from django.template.loader import render_to_string

# def send_otp_email(email, otp):
#     subject = "Your Login OTP"
#     message = f"Your OTP is {otp}. It is valid for 5 minutes." 
#     from_email = settings.EMAIL_HOST_USER

#     html_content = render_to_string("email/otp_send_email.html",{
#         'otp' : otp,
#         'project_name' : "Shopix"
#     })

#     email_to_send = EmailMultiAlternatives(subject,'',from_email,[email])

#     email_to_send.attach_alternative(html_content, "text/html")

#     email_to_send.send()








