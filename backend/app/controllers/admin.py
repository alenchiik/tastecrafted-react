from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy import select, func
from sqlalchemy.ext.asyncio import AsyncSession

from app.database.tables import User
from app.dependencies import get_db, require_superadmin
from app.schemas.admin import ChangeUserRoleRequest
from app.schemas.user import UserPublic

router = APIRouter(prefix="/admin", tags=["admin"])


@router.patch(
    "/users/{user_id}/role",
    response_model=UserPublic,
    dependencies=[Depends(require_superadmin)],
)
async def change_user_role(
    user_id: int,
    payload: ChangeUserRoleRequest,
    db: AsyncSession = Depends(get_db),
):
    user = await db.scalar(select(User).where(User.id == user_id))
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    # Защита: не дать случайно убрать последнего superadmin
    if user.role == "superadmin" and payload.role != "superadmin":
        superadmins_count = await db.scalar(
            select(func.count()).select_from(User).where(User.role == "superadmin")
        )
        if (superadmins_count or 0) <= 1:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Cannot downgrade the last superadmin",
            )

    user.role = payload.role.value  # enum -> str
    await db.commit()
    await db.refresh(user)
    return user