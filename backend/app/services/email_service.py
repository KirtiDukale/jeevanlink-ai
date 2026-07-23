import smtplib

from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart

from app.config import (
    EMAIL_HOST,
    EMAIL_PORT,
    EMAIL_USERNAME,
    EMAIL_PASSWORD
)


def send_email(
    receiver_email: str,
    subject: str,
    message: str
):
    try:
        email = MIMEMultipart()

        email["From"] = EMAIL_USERNAME
        email["To"] = receiver_email
        email["Subject"] = subject

        email.attach(
            MIMEText(
                message,
                "plain"
            )
        )

        server = smtplib.SMTP(
            EMAIL_HOST,
            EMAIL_PORT
        )

        server.starttls()

        server.login(
            EMAIL_USERNAME,
            EMAIL_PASSWORD
        )

        server.sendmail(
            EMAIL_USERNAME,
            receiver_email,
            email.as_string()
        )

        server.quit()

        return True

    except Exception as e:
        print("====================================")
        print("EMAIL ERROR:")
        print(type(e).__name__)
        print(str(e))
        print("====================================")
        return False