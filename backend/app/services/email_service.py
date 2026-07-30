import requests

from app.config import (
    BREVO_API_KEY,
    SENDER_EMAIL,
    SENDER_NAME
)


def send_email(receiver_email, subject, message):

    url = "https://api.brevo.com/v3/smtp/email"

    headers = {
        "accept": "application/json",
        "api-key": BREVO_API_KEY,
        "content-type": "application/json"
    }

    payload = {
        "sender": {
            "name": SENDER_NAME,
            "email": SENDER_EMAIL
        },
        "to": [
            {
                "email": receiver_email
            }
        ],
        "subject": subject,
        "textContent": message
    }

    try:

        response = requests.post(
            url,
            json=payload,
            headers=headers,
            timeout=20
        )

        print(response.status_code)
        print(response.text)

        return response.status_code == 201

    except Exception as e:

        print(e)

        return False