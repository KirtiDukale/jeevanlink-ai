from pydantic import BaseModel, EmailStr


# -----------------------------
# Hospital Register
# -----------------------------
class HospitalCreate(BaseModel):
    hospital_name: str
    registration_number: str
    email: EmailStr
    password: str
    mobile: str
    address: str
    city: str
    license: str


# -----------------------------
# Hospital Update
# -----------------------------
class HospitalUpdate(BaseModel):
    hospital_name: str
    mobile: str
    address: str
    city: str


# -----------------------------
# Hospital Response
# -----------------------------
class HospitalResponse(BaseModel):
    id: int
    hospital_name: str
    registration_number: str
    email: EmailStr
    mobile: str
    address: str
    city: str
    license: str
    status: str

    class Config:
        from_attributes = True