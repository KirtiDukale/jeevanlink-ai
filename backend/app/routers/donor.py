from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db, get_current_user

from app.models.donor import Donor
from app.models.donation_history import DonationHistory
from app.models.life_credit import LifeCredit
from app.models.certificate import Certificate

from app.schemas.donor import DonorUpdate

router = APIRouter(
    prefix="/donor",
    tags=["Donor"]
)


# ------------------------------------
# Get Donor Profile
# ------------------------------------
@router.get("/profile")
def get_profile(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    donor = db.query(Donor).filter(
        Donor.id == current_user["id"]
    ).first()

    if donor is None:
        raise HTTPException(
            status_code=404,
            detail="Donor not found"
        )

    return donor


# ------------------------------------
# Update Donor Profile
# ------------------------------------
@router.put("/profile")
def update_profile(
    donor_data: DonorUpdate,
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):
    donor = db.query(Donor).filter(
        Donor.id == current_user["id"]
    ).first()

    if donor is None:
        raise HTTPException(
            status_code=404,
            detail="Donor not found"
        )

    donor.name = donor_data.name
    donor.mobile = donor_data.mobile
    donor.address = donor_data.address
    donor.working_address = donor_data.working_address
    donor.city = donor_data.city
    
    donor.pincode = donor_data.pincode

    donor.blood_group = donor_data.blood_group
    donor.age = donor_data.age
    donor.weight = donor_data.weight
    donor.disease = donor_data.disease

    # जर DonorUpdate मध्ये blood_group field असेल तर ही line ठेव
    
    donor.blood_group = donor_data.blood_group

    db.commit()
    db.refresh(donor)

    return {
        "message": "Profile Updated Successfully"
    }


# ------------------------------------
# Donation History
# ------------------------------------
@router.get("/history")
def donation_history(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    history = db.query(DonationHistory).filter(
        DonationHistory.donor_id == current_user["id"]
    ).all()

    return history


# ------------------------------------
# Life Credits
# ------------------------------------
@router.get("/life-credits")
def life_credits(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    credits = db.query(LifeCredit).filter(
        LifeCredit.donor_id == current_user["id"]
    ).first()

    if credits is None:
        return {
            "life_credits": 0
        }

    return credits


# ------------------------------------
# Certificates
# ------------------------------------
@router.get("/certificates")
def certificates(
    current_user=Depends(get_current_user),
    db: Session = Depends(get_db)
):

    certificates = db.query(Certificate).filter(
        Certificate.donor_id == current_user["id"]
    ).all()

    return certificates