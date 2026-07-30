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

        if donor.age < 18:
            continue

        if donor.weight < 50:
            continue

        if donor.disease:
            disease = donor.disease.strip().lower()
            if disease not in ["healthy", "none", "no"]:
                continue

        if donor.city is None or emergency.city is None:
            continue

        if donor.city.strip().lower() != emergency.city.strip().lower():
            continue

        if not donor.is_available:
            continue

        if donor.status != "Active":
            continue

        if donor.last_donation_date:
            days = (date.today() - donor.last_donation_date).days
            if days < 90:
                continue

        credit = db.query(LifeCredit).filter(
            LifeCredit.donor_id == donor.id
        ).first()

        score = credit.credits if credit else 0

        area_match = 0
        if emergency.area and donor.area:
            if donor.area.strip().lower() == emergency.area.strip().lower():
                area_match = 3
            else:
                area_match = 1

        priority = str(emergency.priority or "").strip().lower()
        if priority == "critical":
            priority_weight = 3
        elif priority == "urgent":
            priority_weight = 2
        else:
            priority_weight = 1

        eligible.append({
            "id": donor.id,
            "name": donor.name,
            "email": donor.email,
            "blood_group": donor.blood_group,
            "mobile": donor.mobile,
            "city": donor.city,
            "area": donor.area,
            "score": score,
            "area_match": area_match,
            "priority_weight": priority_weight
        })

    eligible.sort(
        key=lambda x: (
            x["priority_weight"],
            x["area_match"],
            x["score"]
        ),
        reverse=True
    )

    return eligible