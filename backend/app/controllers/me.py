import uuid

from fastapi import APIRouter, Depends
from sqlalchemy import delete, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.tables import Favorite, Item
from app.schemas.item import ItemCard
from app.dependencies import get_current_user, get_db
from app.database.tables import User

router = APIRouter(prefix="/me", tags=["me"])


@router.get("/favorites", response_model=list[ItemCard])
async def my_favorites(
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    stmt = (
        select(Item)
        .join(Favorite, Favorite.item_id == Item.id)
        .where(Favorite.user_id == current_user.id)
    )

    result = await db.scalars(stmt)
    return result.all()


@router.post("/favorites/{item_id}")
async def add_favorite(
    item_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    db.add(Favorite(user_id=current_user.id, item_id=item_id))
    await db.commit()
    return {"ok": True}


@router.delete("/favorites/{item_id}")
async def remove_favorite(
    item_id: int,
    current_user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
):
    await db.execute(
        delete(Favorite).where(
            Favorite.user_id == current_user.id,
            Favorite.item_id == item_id,
        )
    )
    await db.commit()
    return {"ok": True}