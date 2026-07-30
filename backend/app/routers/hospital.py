from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db, get_current_user
from app.models.hospital import Hospital
from app.schemas.hospital import HospitalUpdate

router = APIRouter(
    prefix="/hospital",
    tags=["Hospital"]
)


# -----------------------------
# Hospital Dashboard
# -----------------------------
@router.get("/dashboard")
def dashboard(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    hospital = db.query(Hospital).filter(
        Hospital.id == current_user["id"]
    ).first()

    if hospital is None:
        raise HTTPException(
            status_code=404,
            detail="Hospital not found"
        )

    return {
        "message": "Welcome Hospital",
        "hospital_name": hospital.hospital_name,
        "status": hospital.status
    }


# -----------------------------
# Get Hospital Profile
# -----------------------------
@router.get("/profile")
def get_profile(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    hospital = db.query(Hospital).filter(
        Hospital.id == current_user["id"]
    ).first()

    if hospital is None:
        raise HTTPException(
            status_code=404,
            detail="Hospital not found"
        )

    return hospital


# -----------------------------
# Update Hospital Profile
# -----------------------------
@router.put("/profile")
def update_profile(
    hospital_data: HospitalUpdate,
    current_user=Depends(get_current_user),
    db: Session =Depends(get_db)
):

    hospital = db.query(Hospital).filter(
        Hospital.id == current_user["id"]
    ).first()

    if hospital is None:
        raise HTTPException(
            status_code=404,
            detail="Hospital not found"
        )

    hospital.hospital_name = hospital_data.hospital_name
    hospital.mobile = hospital_data.mobile
    hospital.address = hospital_data.address
    hospital.city = hospital_data.city

    db.commit()
    db.refresh(hospital)

    return {
        "message": "Hospital Profile Updated Successfully",
        "hospital": {
            "hospital_name": hospital.hospital_name,
            "registration_number": hospital.registration_number,
            "email": hospital.email,
            "mobile": hospital.mobile,
            "address": hospital.address,
            "city": hospital.city,
            "license": hospital.license,
            "status": hospital.status
        }
    }