from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db
from app.services.ai_matching import find_matching_donors
from app.services.hospital_suggestion import find_nearby_hospitals_with_blood
from app.models.emergency_request import EmergencyRequest

router = APIRouter(
    prefix="/matching",
    tags=["AI Matching"]
)


@router.get("/{emergency_id}")
def match_donors(
    emergency_id: int,
    db: Session = Depends(get_db)
):

    donors = find_matching_donors(
        emergency_id,
        db
    )

    if len(donors) == 0:
        emergency = db.query(EmergencyRequest).filter(
            EmergencyRequest.id == emergency_id
        ).first()

        nearby = []
        if emergency is not None:
            nearby = find_nearby_hospitals_with_blood(
                emergency,
                db
            )

        return {
            "message": "No Eligible Donors Found",
            "eligible_count": 0,
            "donors": [],
            "nearby_hospitals": nearby,
            "next_step": "Contact nearby hospitals or create a blood transfer request"
        }

    response = []

    for donor in donors:

        response.append({

            "id": donor["id"],

            "name": donor["name"],

            "blood_group": donor["blood_group"],

            "mobile": donor["mobile"],

            "city": donor["city"],

            "life_credit": donor.get("score", 0)

        })

    return response