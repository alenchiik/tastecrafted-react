from __future__ import annotations

from datetime import datetime
from typing import Optional, List, Literal

from app.schemas.common import APIModel




class IngredientIn(APIModel):
    name: str
    amount: Optional[str] = None


class IngredientOut(APIModel):
    name: str
    amount: Optional[str] = None



class RecipeStepIn(APIModel):
    order: Optional[int] = None
    text: str

class ItemUpdate(APIModel):
    title: Optional[str] = None
    image_url: Optional[str] = None
    short_description: Optional[str] = None
    cooking_time_min: Optional[int] = None
    calories_kcal: Optional[int] = None
    cuisine: Optional[str] = None
    servings: Optional[int] = None
    steps: Optional[List[RecipeStepIn]] = None

class RecipeStepOut(APIModel):
    id: int
    order: int
    text: str

    class Config:
        from_attributes = True


ItemType = Literal["recipe", "drink"]


class ItemCard(APIModel):
    id: int
    type: ItemType
    title: str
    slug: str
    short_description: Optional[str] = None
    image_url: Optional[str] = None
    cooking_time_min: Optional[int] = None
    calories_kcal: Optional[int] = None
    cuisine: Optional[str] = None


class ItemDetail(APIModel):
    id: int
    type: ItemType
    title: str
    slug: str
    short_description: Optional[str] = None
    image_url: Optional[str] = None
    cooking_time_min: Optional[int] = None
    servings: Optional[int] = None
    calories_kcal: Optional[int] = None
    cuisine: Optional[str] = None
    created_at: datetime
    updated_at: Optional[datetime] = None

    ingredients: List[IngredientOut] = []
    steps: List[RecipeStepOut] = []


class ItemCreate(APIModel):
    type: ItemType
    title: str
    slug: str

    short_description: Optional[str] = None
    image_url: Optional[str] = None
    cooking_time_min: Optional[int] = None
    servings: Optional[int] = None
    calories_kcal: Optional[int] = None
    cuisine: Optional[str] = None

    ingredients: List[IngredientIn] = []
    steps: List[RecipeStepIn] = []