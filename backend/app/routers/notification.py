from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db

from app.models.donor import Donor
from app.models.emergency_request import EmergencyRequest

from app.services.email_service import send_email

router = APIRouter(
    prefix="/notification",
    tags=["Notification"]
)


@router.post("/send/{emergency_id}")
def send_notifications(
    emergency_id: int,
    db: Session = Depends(get_db)
):

    emergency = db.query(EmergencyRequest).filter(
        EmergencyRequest.id == emergency_id
    ).first()

    if emergency is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency Request Not Found"
        )

    donors = db.query(Donor).filter(
        Donor.blood_group == emergency.blood_group,
        Donor.city == emergency.city,
        Donor.status == "Active",
        Donor.is_available == True
    ).all()

    if len(donors) == 0:

        return {
            "message": "No Eligible Donors Found"
        }

    sent = 0

    for donor in donors:

        subject = "🩸 JeevanLink AI Emergency Blood Request"

        body = f"""
Dear {donor.name},

A verified hospital near you urgently requires blood.

Hospital : {emergency.hospital_address}

Blood Group : {emergency.blood_group}

Units Required : {emergency.units_required}

Location : {emergency.city}

Priority : {emergency.priority}

Please login to JeevanLink AI and respond.

Accept / Reject

Thank You ❤️
"""

        if send_email(
            donor.email,
            subject,
            body
        ):
            sent += 1

    return {
        "message": "Notifications Sent Successfully",
        "total_donors": len(donors),
        "emails_sent": sent
    }