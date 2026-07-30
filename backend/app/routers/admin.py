from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.utils.dependencies import get_db
from app.schemas.donor import DonorCreate
from app.services.hashing import hash_password

from app.models.hospital import Hospital
from app.models.donor import Donor
from app.models.emergency_request import EmergencyRequest
from app.models.donation_history import DonationHistory
from app.models.life_credit import LifeCredit

router = APIRouter(
    prefix="/admin",
    tags=["Admin"]
)


# ------------------------------
# Dashboard
# ------------------------------
@router.get("/dashboard")
def dashboard(db: Session = Depends(get_db)):
    total_donors = db.query(Donor).count()
    total_hospitals = db.query(Hospital).count()
    total_requests = db.query(EmergencyRequest).count()

    pending_hospitals = (
        db.query(Hospital)
        .filter(Hospital.status == "Pending")
        .count()
    )

    return {
        "total_donors": total_donors,
        "total_hospitals": total_hospitals,
        "total_emergency_requests": total_requests,
        "pending_hospitals": pending_hospitals
    }


# ------------------------------
# Get Hospitals
# ------------------------------
@router.get("/hospitals")
def get_hospitals(db: Session = Depends(get_db)):
    return db.query(Hospital).all()


# ------------------------------
# Get Donors
# ------------------------------
@router.get("/donors")
def get_donors(db: Session = Depends(get_db)):
    return db.query(Donor).all()


# ------------------------------
# Approve Hospital
# ------------------------------
@router.put("/approve/{hospital_id}")
def approve_hospital(
    hospital_id: int,
    db: Session = Depends(get_db)
):
    hospital = (
        db.query(Hospital)
        .filter(Hospital.id == hospital_id)
        .first()
    )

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


# ------------------------------
# Reject Hospital
# ------------------------------
@router.put("/reject/{hospital_id}")
def reject_hospital(
    hospital_id: int,
    db: Session = Depends(get_db)
):
    hospital = (
        db.query(Hospital)
        .filter(Hospital.id == hospital_id)
        .first()
    )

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


# ------------------------------
# Admin Analytics
# ------------------------------
@router.get("/analytics")
def analytics(db: Session = Depends(get_db)):

    total_donors = db.query(Donor).count()

    total_hospitals = db.query(Hospital).count()

    approved_hospitals = (
        db.query(Hospital)
        .filter(Hospital.status == "Approved")
        .count()
    )

    pending_hospitals = (
        db.query(Hospital)
        .filter(Hospital.status == "Pending")
        .count()
    )

    total_requests = db.query(EmergencyRequest).count()

    completed_donations = (
        db.query(DonationHistory)
        .filter(DonationHistory.status == "Completed")
        .count()
    )

    total_life_credits = db.query(
        func.sum(LifeCredit.credits)
    ).scalar()

    return {
        "total_donors": total_donors,
        "total_hospitals": total_hospitals,
        "approved_hospitals": approved_hospitals,
        "pending_hospitals": pending_hospitals,
        "total_emergency_requests": total_requests,
        "completed_donations": completed_donations,
        "total_life_credits": total_life_credits or 0
    }


# ------------------------------
# Blood Statistics
# ------------------------------
@router.get("/blood-statistics")
def blood_statistics(db: Session = Depends(get_db)):

    result = (
        db.query(
            Donor.blood_group,
            func.count(Donor.id)
        )
        .group_by(Donor.blood_group)
        .all()
    )

    return [
        {
            "blood_group": row[0],
            "count": row[1]
        }
        for row in result
    ]


# ------------------------------
# Admin / Blood Camp Staff
# Register New Donor
# ------------------------------
@router.post("/add-donor")
def add_donor(
    donor: DonorCreate,
    db: Session = Depends(get_db)
):

    # Check Mobile
    existing_mobile = (
        db.query(Donor)
        .filter(Donor.mobile == donor.mobile)
        .first()
    )

    if existing_mobile:
        raise HTTPException(
            status_code=400,
            detail="Mobile number already registered"
        )

    # Check Email
    existing_email = (
        db.query(Donor)
        .filter(Donor.email == donor.email)
        .first()
    )

    if existing_email:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    # Create Donor
    new_donor = Donor(
    name=donor.name,
    email=donor.email,
    password=hash_password(donor.password),

    mobile=donor.mobile,
    address=donor.address,
    working_address=donor.working_address,
    city=donor.city,
    area=getattr(donor, "area", None),
    pincode=donor.pincode,

    blood_group=donor.blood_group,
    age=donor.age,
    weight=donor.weight,
    disease=donor.disease,

    status="Active",
    is_available=True
)

    db.add(new_donor)
    db.commit()
    db.refresh(new_donor)

    # Create Life Credit
    credit = LifeCredit(
        donor_id=new_donor.id,
        credits=0,
        badge="Bronze"
    )

    db.add(credit)
    db.commit()

    return {
        "message": "Donor Registered Successfully by Admin",
        "donor_id": new_donor.id,
        "status": "Verified"
    }