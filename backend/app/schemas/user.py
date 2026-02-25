from datetime import datetime
from typing import Optional, Literal

from pydantic import EmailStr
from app.schemas.common import APIModel


class UserPublic(APIModel):
    id: int
    email: EmailStr
    name: str
    created_at: datetime
    avatar_url: str | None = None

    class Config:
        from_attributes = True


class UserResponse(APIModel):
    id: int
    email: EmailStr
    name: str
    role: Literal["basic", "admin", "superadmin"]
    created_at: datetime
    avatar_url: str | None = None

    class Config:
        from_attributes = True


class UserUpdate(APIModel):
    name: str = None
    avatar_url: str | None = None

    class Config:
        from_attributes = True