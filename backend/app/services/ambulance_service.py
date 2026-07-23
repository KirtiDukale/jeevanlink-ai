from sqlalchemy.orm import Session

from app.models.ambulance import Ambulance


def find_free_ambulances(db: Session):

    ambulances = db.query(Ambulance).filter(
        Ambulance.status == "Free"
    ).all()

    return ambulances