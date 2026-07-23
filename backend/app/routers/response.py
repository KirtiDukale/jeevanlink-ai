from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.utils.dependencies import get_db

from app.models.donor_response import DonorResponse
from app.models.emergency_request import EmergencyRequest


router = APIRouter(
    prefix="/response",
    tags=["Donor Response"]
)


# -----------------------------------
# Donor Accept Request
# -----------------------------------

@router.get("/accept/{token}")
def accept_request(
    token: str,
    db: Session = Depends(get_db)
):

    # Find donor response using token
    donor_response = db.query(DonorResponse).filter(
        DonorResponse.token == token
    ).first()


    if donor_response is None:
        raise HTTPException(
            status_code=404,
            detail="Invalid Token"
        )


    emergency = db.query(EmergencyRequest).filter(
        EmergencyRequest.id == donor_response.emergency_request_id
    ).first()


    if emergency is None:
        raise HTTPException(
            status_code=404,
            detail="Emergency Request Not Found"
        )


    # Already assigned
    if emergency.status == "Assigned":

        return {
            "success": False,
            "message": "Blood request already fulfilled."
        }


    # Update response

    donor_response.response = "Accepted"

    emergency.assigned_donor_id = donor_response.donor_id

    emergency.status = "Assigned" 

    # Close other pending donor responses

    db.query(DonorResponse).filter(
      DonorResponse.emergency_request_id == emergency.id,
      DonorResponse.id != donor_response.id,
      DonorResponse.response == "Pending"
).update(
    {
        DonorResponse.response: "Closed"
    }
)


    db.commit()


    return {
        "success": True,
        "message": "Thank you! You accepted the blood request.",
        "status": "Assigned"
    }



# -----------------------------------
# Donor Reject Request
# -----------------------------------

@router.get("/reject/{token}")
def reject_request(
    token: str,
    db: Session = Depends(get_db)
):

    donor_response = db.query(DonorResponse).filter(
        DonorResponse.token == token
    ).first()


    if donor_response is None:
        raise HTTPException(
            status_code=404,
            detail="Invalid Token"
        )


    # Update response

    donor_response.response = "Rejected"


    db.commit()


    return {
        "success": True,
        "message": "You rejected the blood request."
    }