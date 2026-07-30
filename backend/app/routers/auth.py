from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db

from app.models.donor import Donor
from app.models.hospital import Hospital
from app.models.admin import Admin

from app.schemas.hospital import HospitalCreate
from app.schemas.auth import LoginRequest
from app.schemas.admin import AdminLogin

from app.services.hashing import (
    hash_password,
    verify_password
)

from app.services.jwt_service import create_access_token


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


# ------------------------------
# Donor Login
# ------------------------------

@router.post("/donor/login")
def donor_login(
    user: LoginRequest,
    db: Session = Depends(get_db)
):

    donor = db.query(Donor).filter(
        Donor.email == user.email
    ).first()

    if donor is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid Email"
        )

    if not verify_password(
        user.password,
        donor.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid Password"
        )

    token = create_access_token(
        {
            "id": donor.id,
            "email": donor.email,
            "role": "donor"
        }
    )

    return {
        "message": "Donor Login Successful",
        "access_token": token,
        "token_type": "bearer"
    }


# ------------------------------
# Hospital Register
# ------------------------------

@router.post("/hospital/register")
def hospital_register(
    hospital: HospitalCreate,
    db: Session = Depends(get_db)
):

    existing = db.query(Hospital).filter(
        Hospital.email == hospital.email
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Hospital already registered"
        )

    new_hospital = Hospital(
        hospital_name=hospital.hospital_name,
        registration_number=hospital.registration_number,
        email=hospital.email,
        password=hash_password(hospital.password),
        mobile=hospital.mobile,
        address=hospital.address,
        city=hospital.city,
        license=hospital.license,
        status="Pending"
    )

    db.add(new_hospital)
    db.commit()
    db.refresh(new_hospital)

    return {
        "message": "Hospital Registered Successfully",
        "status": "Pending Admin Approval"
    }


# ------------------------------
# Hospital Login
# ------------------------------

@router.post("/hospital/login")
def hospital_login(
    user: LoginRequest,
    db: Session = Depends(get_db)
):

    hospital = db.query(Hospital).filter(
        Hospital.email == user.email
    ).first()

    if hospital is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid Email"
        )

    if hospital.status != "Approved":
        raise HTTPException(
            status_code=403,
            detail="Hospital not approved by Admin"
        )

    if not verify_password(
        user.password,
        hospital.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid Password"
        )

    token = create_access_token(
        {
            "id": hospital.id,
            "email": hospital.email,
            "role": "hospital"
        }
    )

    return {
        "message": "Hospital Login Successful",
        "access_token": token,
        "token_type": "bearer"
    }


# ------------------------------
# Admin Login
# ------------------------------

@router.post("/admin/login")
def admin_login(
    admin: AdminLogin,
    db: Session = Depends(get_db)
):

    admin_user = db.query(Admin).filter(
        Admin.username == admin.username
    ).first()

    if admin_user is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid Username"
        )

    if not verify_password(
        admin.password,
        admin_user.password
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid Password"
        )

    token = create_access_token(
        {
            "id": admin_user.id,
            "username": admin_user.username,
            "role": "admin"
        }
    )

    return {
        "message": "Admin Login Successful",
        "access_token": token,
        "token_type": "bearer"
    }