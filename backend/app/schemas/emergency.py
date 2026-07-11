from pydantic import BaseModel
from datetime import date


class EmergencyRequestCreate(BaseModel):
    blood_group: str
    units_required: int
    priority: str
    required_before: date


class EmergencyRequestResponse(BaseModel):
    id: int
    hospital_id: int
    blood_group: str
    units_required: int
    priority: str
    required_before: date
    status: str

    class Config:
        from_attributes = True