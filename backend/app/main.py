from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.init_db import init_database

from app.routers.auth import router as auth_router
from app.routers.admin import router as admin_router
from app.routers.donor import router as donor_router
from app.routers.hospital import router as hospital_router
from app.routers.emergency import router as emergency_router
from app.routers.matching import router as matching_router
from app.routers.donation import router as donation_router
from app.routers.certificate import router as certificate_router
from app.routers.notification import router as notification_router
from app.routers.response import router as response_router
from app.routers.blood_transfer import router as blood_transfer_router
from app.middleware.logger import log_requests
app = FastAPI(
    title="JeevanLink AI",
    version="1.0.0",
    description="Blood Donation Management System"
)


# Create database tables
@app.on_event("startup")
def startup():
    init_database()


# CORS Configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Change this to your frontend URL in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Routers
app.include_router(auth_router)
app.include_router(admin_router)
app.include_router(donor_router)
app.include_router(hospital_router)
app.include_router(emergency_router)
app.include_router(matching_router)
app.include_router(donation_router)
app.include_router(certificate_router)
app.include_router(notification_router)
app.include_router(response_router)
app.include_router(blood_transfer_router)

app.middleware("http")(log_requests)

# Home Route
@app.get("/") 
def home():
    return {
        "message": "Welcome to JeevanLink AI Backend",
        "status": "Running"
    }