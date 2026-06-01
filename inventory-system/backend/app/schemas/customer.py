"""
Pydantic schemas for Customer validation and serialization.
"""
from pydantic import BaseModel, Field, EmailStr, field_validator
from typing import Optional


class CustomerBase(BaseModel):
    full_name: str = Field(..., min_length=1, max_length=255)
    email: EmailStr
    phone_number: Optional[str] = Field(None, max_length=30)

    @field_validator("full_name")
    @classmethod
    def name_strip(cls, v: str) -> str:
        return v.strip()


class CustomerCreate(CustomerBase):
    pass


class CustomerResponse(CustomerBase):
    id: int

    model_config = {"from_attributes": True}
