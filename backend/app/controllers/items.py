from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession

from app.dependencies import get_db
from app.schemas.items import ItemCard, ItemDetail, ItemCreate, ItemUpdate
from app.services.items import (
    list_items,
    get_item_by_slug,
    create_item,
    update_item_by_slug,
)

router = APIRouter(prefix="/items", tags=["items"])


def _to_item_detail_dict(item) -> dict:
    # ingredients: ожидаем, что item.ingredients это связи, где есть ingredient.name и link.amount
    ingredients = []
    for link in (getattr(item, "ingredients", None) or []):
        ing = getattr(link, "ingredient", None)
        if not ing:
            continue
        ingredients.append(
            {
                "name": ing.name,
                "amount": getattr(link, "amount", None),
            }
        )

    # steps: item.steps (RecipeStep)
    steps = [
        {"id": s.id, "order": s.order, "text": s.text}
        for s in (getattr(item, "steps", None) or [])
    ]

    return {
        "id": item.id,
        "type": item.type,
        "title": item.title,
        "slug": item.slug,
        "short_description": getattr(item, "short_description", None),
        "image_url": getattr(item, "image_url", None),
        "cooking_time_min": getattr(item, "cooking_time_min", None),
        "calories_kcal": getattr(item, "calories_kcal", None),
        "cuisine": getattr(item, "cuisine", None),
        "servings": getattr(item, "servings", None),
        "created_at": item.created_at,
        "updated_at": getattr(item, "updated_at", None),
        "ingredients": ingredients,
        "steps": steps,
    }


@router.get("", response_model=list[ItemCard])
async def items_list(
    type: str | None = None,
    db: AsyncSession = Depends(get_db),
):
    return await list_items(db, type=type)


@router.get("/{slug}", response_model=ItemDetail)
async def item_detail(
    slug: str,
    db: AsyncSession = Depends(get_db),
):
    item = await get_item_by_slug(db, slug)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")
    return _to_item_detail_dict(item)


@router.post("", response_model=ItemDetail)
async def item_create(
    payload: ItemCreate,
    db: AsyncSession = Depends(get_db),
):
    created = await create_item(db, payload)

    # важно: вернуть с подгруженными relationships (steps/ingredients)
    item = await get_item_by_slug(db, created.slug)
    if not item:
        raise HTTPException(status_code=500, detail="Item not found after create")

    return _to_item_detail_dict(item)


@router.patch("/{slug}", response_model=ItemDetail)
async def item_update(
    slug: str,
    payload: ItemUpdate,
    db: AsyncSession = Depends(get_db),
):
    updated = await update_item_by_slug(db, slug, payload)
    if not updated:
        raise HTTPException(status_code=404, detail="Item not found")

    # снова читаем детально (чтобы steps/ingredients точно были загружены)
    item = await get_item_by_slug(db, slug)
    if not item:
        raise HTTPException(status_code=404, detail="Item not found")

    return _to_item_detail_dict(item)