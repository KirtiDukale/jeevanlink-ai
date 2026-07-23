from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db
from app.services.ai_matching import find_matching_donors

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
        raise HTTPException(
            status_code=404,
            detail="No Eligible Donors Found"
        )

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