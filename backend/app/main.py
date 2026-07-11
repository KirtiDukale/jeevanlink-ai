from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.database.init_db import init_database

from app.routers.auth import router as auth_router
from app.routers.admin import router as admin_router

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


# Home Route
@app.get("/")
def home():
    return {
        "message": "Welcome to JeevanLink AI Backend",
        "status": "Running"
    }