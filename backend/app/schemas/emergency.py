from pydantic import BaseModel


class EmergencyCreate(BaseModel):
    blood_group: str
    units_required: int
    patient_name: str
    hospital_address: str
    city: str
    area: str
    priority: str


class EmergencyResponse(BaseModel):
    id: int
    blood_group: str
    units_required: int
    patient_name: str
    hospital_address: str
    city: str
    area: str = ""
    priority: str
    status: str

    class Config:
        from_attributes = True


# -----------------------------
# NEW SCHEMAS (ADD BELOW)
# -----------------------------

class EmergencySearchResponse(BaseModel):
    id: int
    name: str
    blood_group: str
    city: str
    health_status: str


class SendRequest(BaseModel):
    emergency_request_id: int