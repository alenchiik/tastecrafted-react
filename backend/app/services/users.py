from sqlalchemy.ext.asyncio import AsyncSession
from app.schemas.user import UserUpdate


async def update_user(db: AsyncSession, user, payload: UserUpdate):
    data = payload.dict(exclude_unset=True)

    for k, v in data.items():
        setattr(user, k, v)

    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user