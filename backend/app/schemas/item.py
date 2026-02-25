import uuid
from datetime import datetime
from typing import Optional, List
from app.schemas.common import APIModel


class ItemCard(APIModel):
    id: uuid.UUID
    type: str
    title: str
    slug: str
    short_description: str | None = None
    image_url: str | None = None
    cooking_time_min: int | None = None
    calories_kcal: int | None = None


class ItemDetail(APIModel):
    id: int
    type: str
    title: str
    slug: str
    short_description: str | None = None
    image_url: str | None = None
    cooking_time_min: int | None = None
    servings: int | None = None
    calories_kcal: int | None = None
    created_at: datetime
    updated_at: datetime

class RecipeStepIn(APIModel):
    order: Optional[int] = None
    text: str

class RecipeStepOut(APIModel):
    id: int
    order: int
    text: str

    class Config:
        from_attributes = True