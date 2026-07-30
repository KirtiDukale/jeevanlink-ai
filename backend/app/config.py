from dotenv import load_dotenv
import os

load_dotenv()

DB_HOST = os.getenv("DB_HOST")
DB_PORT = os.getenv("DB_PORT")
DB_USER = os.getenv("DB_USER")
DB_PASSWORD = os.getenv("DB_PASSWORD")
DB_NAME = os.getenv("DB_NAME")

BREVO_API_KEY = os.getenv("BREVO_API_KEY")
SENDER_EMAIL = os.getenv("SENDER_EMAIL")
SENDER_NAME = os.getenv("SENDER_NAME")

SECRET_KEY = os.getenv("SECRET_KEY")
ALGORITHM = os.getenv("ALGORITHM")
ACCESS_TOKEN_EXPIRE_MINUTES = int(os.getenv("ACCESS_TOKEN_EXPIRE_MINUTES"))
EMAIL_HOST = os.getenv(
    "EMAIL_HOST"
)


EMAIL_PORT = int(
    os.getenv(
        "EMAIL_PORT"
    )
)


EMAIL_USERNAME = os.getenv(
    "EMAIL_USERNAME"
)



EMAIL_PASSWORD = os.getenv(
    "EMAIL_PASSWORD"
)



# print("EMAIL_HOST =", EMAIL_HOST)
# print("EMAIL_PORT =", EMAIL_PORT)
# print("EMAIL_USERNAME =", EMAIL_USERNAME)
# print("EMAIL_PASSWORD =", EMAIL_PASSWORD)