from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database.database import get_db
from app.models.hospital import Hospital
from app.models.donor import Donor
from app.models.emergency_request import EmergencyRequest
from app.utils.dependencies import get_current_user

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):
    total_donors = db.query(Donor).count()
    total_hospitals = db.query(Hospital).count()
    total_requests = db.query(EmergencyRequest).count()

    pending_hospitals = db.query(Hospital).filter(
        Hospital.status == "Pending"
    ).count()

    return {
        "total_donors": total_donors,
        "total_hospitals": total_hospitals,
        "total_emergency_requests": total_requests,
        "pending_hospitals": pending_hospitals
    }


@router.get("/hospitals")
def get_hospitals(db: Session = Depends(get_db)):
    return db.query(Hospital).all()


@router.get("/donors")
def get_donors(db: Session = Depends(get_db)):
    return db.query(Donor).all()


@router.put("/approve/{hospital_id}")
def approve_hospital(
    hospital_id: int,
    db: Session = Depends(get_db)
):
    hospital = db.query(Hospital).filter(
        Hospital.id == hospital_id
    ).first()

    if hospital is None:
        raise HTTPException(
            status_code=404,
            detail="Hospital not found"
        )

    hospital.status = "Approved"

    db.commit()

    return {
        "message": "Hospital Approved Successfully"
    }


@router.put("/reject/{hospital_id}")
def reject_hospital(
    hospital_id: int,
    db: Session = Depends(get_db)
):
    hospital = db.query(Hospital).filter(
        Hospital.id == hospital_id
    ).first()

    if hospital is None:
        raise HTTPException(
            status_code=404,
            detail="Hospital not found"
        )

    hospital.status = "Rejected"

    db.commit()

    return {
        "message": "Hospital Rejected Successfully"
    }
@router.get("/dashboard")
def dashboard(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    if current_user["role"] != "admin":
        raise HTTPException(
            status_code=403,
            detail="Access Denied"
        )

    total_donors = db.query(Donor).count()
    total_hospitals = db.query(Hospital).count()
    total_requests = db.query(EmergencyRequest).count()

    pending_hospitals = db.query(Hospital).filter(
        Hospital.status == "Pending"
    ).count()

    return {
        "message": "Welcome Admin",
        "total_donors": total_donors,
        "total_hospitals": total_hospitals,
        "total_requests": total_requests,
        "pending_hospitals": pending_hospitals
    }    
