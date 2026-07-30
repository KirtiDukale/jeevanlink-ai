from pydantic import BaseModel, EmailStr
from typing import Optional


# ------------------------------
# Create Donor (Admin/Blood Camp)
# ------------------------------

class DonorCreate(BaseModel):
    name: str
    email: EmailStr
    password: str
    mobile: str

    address: str
    working_address: str

    city: str
    area: Optional[str] = None
    
    pincode: str

    blood_group: str
    age: int
    weight: float
    disease: Optional[str] = None


# ------------------------------
# Update Donor Profile
# ------------------------------

class DonorUpdate(BaseModel):
    name: str
    mobile: str

    address: str
    working_address: str

    city: str
    area: Optional[str] = None
    
    pincode: str

    blood_group: str
    age: int
    weight: float
    disease: Optional[str] = None


# ------------------------------
# Donor Response
# ------------------------------

class DonorResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    mobile: str

    address: str
    working_address: str

    city: str
    area: Optional[str] = None
    
    pincode: str

    blood_group: str
    age: int
    weight: float
    disease: Optional[str]

    class Config:
        from_attributes = True