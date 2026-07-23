from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db
from app.services.donation_service import complete_donation

router = APIRouter(
    prefix="/donation",
    tags=["Donation"]
)


@router.post("/complete")
def donation_complete(
    donor_id: int,
    hospital_id: int,
    request_id: int,
    db: Session = Depends(get_db)
):

    return complete_donation(
        donor_id,
        hospital_id,
        request_id,
        db
    )