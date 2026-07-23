from datetime import date
from sqlalchemy.orm import Session

from app.models.donor import Donor
from app.models.emergency_request import EmergencyRequest
from app.models.life_credit import LifeCredit


def find_matching_donors(emergency_id: int, db: Session):

    emergency = db.query(EmergencyRequest).filter(
        EmergencyRequest.id == emergency_id
    ).first()

    if emergency is None:
        return []

    donors = db.query(Donor).filter(
        Donor.blood_group == emergency.blood_group
    ).all()

    eligible = []

    for donor in donors:

        # Age
        if donor.age < 18:
            continue

        # Weight
        if donor.weight < 50:
            continue

        # Disease
        if donor.disease:
            disease = donor.disease.strip().lower()
            if disease not in ["healthy", "none", "no"]:
                continue

        # City
        if donor.city.strip().lower() != emergency.city.strip().lower():
            continue

        # Availability
        if not donor.is_available:
            continue

        # Active Status
        if donor.status != "Active":
            continue

        # Last Donation
        if donor.last_donation_date:
            days = (date.today() - donor.last_donation_date).days
            if days < 90:
                continue

        # Life Credit
        credit = db.query(LifeCredit).filter(
            LifeCredit.donor_id == donor.id
        ).first()

        score = credit.credits if credit else 0

        eligible.append({
            "id": donor.id,
            "name": donor.name,
            "email": donor.email,
            "blood_group": donor.blood_group,
            "mobile": donor.mobile,
            "city": donor.city,
            "score": score
        })

    eligible.sort(
        key=lambda x: x["score"],
        reverse=True
    )

    return eligible