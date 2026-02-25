from fastapi import APIRouter, Depends
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.ext.asyncio import AsyncSession

from app.dependencies import get_db, get_current_user
from app.schemas.auth import TokenResponse, RegisterRequest
from app.schemas.user import UserPublic, UserResponse, UserUpdate
from app.services.auth import login_user, register_user

router = APIRouter(prefix="/auth", tags=["auth"])


async def update_user(db: AsyncSession, user, payload: UserUpdate):
    data = payload.dict(exclude_unset=True)

    for k, v in data.items():
        setattr(user, k, v)

    db.add(user)
    await db.commit()
    await db.refresh(user)
    return user


@router.post("/login", response_model=TokenResponse)
async def login(
    form_data: OAuth2PasswordRequestForm = Depends(),
    db: AsyncSession = Depends(get_db),
):
    token = await login_user(db, email=form_data.username, password=form_data.password)
    return {"access_token": token, "token_type": "bearer"}


@router.post("/register", response_model=UserPublic)
async def register(payload: RegisterRequest, db: AsyncSession = Depends(get_db)):
    # ВАЖНО: если register_user у тебя принимает только (db, email, password),
    # то поменяй эту строку на: return await register_user(db, payload.email, payload.password)
    return await register_user(db, payload.email, payload.password)


@router.get("/me", response_model=UserResponse)
async def me(current_user=Depends(get_current_user)):
    return current_user


@router.patch("/me", response_model=UserResponse)
async def me_update(
    payload: UserUpdate,
    db: AsyncSession = Depends(get_db),
    current_user=Depends(get_current_user),
):
    return await update_user(db, current_user, payload)