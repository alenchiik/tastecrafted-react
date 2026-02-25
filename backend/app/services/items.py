from __future__ import annotations

from sqlalchemy import select, delete
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload

from app.database.tables import Item, RecipeStep, Ingredient, ItemIngredient


async def list_items(db: AsyncSession, type: str | None = None):
    stmt = select(Item).order_by(Item.id.desc())
    if type:
        stmt = stmt.where(Item.type == type)
    res = await db.scalars(stmt)
    return list(res.all())


async def get_item_by_slug(db: AsyncSession, slug: str):
    stmt = (
        select(Item)
        .where(Item.slug == slug)
        .options(
            selectinload(Item.steps),
            selectinload(Item.ingredients).selectinload(ItemIngredient.ingredient),
        )
    )
    return await db.scalar(stmt)


async def create_item(db: AsyncSession, payload):
    # 1) create item
    item = Item(
        type=payload.type,
        title=payload.title,
        slug=payload.slug,
        short_description=getattr(payload, "short_description", None),
        image_url=getattr(payload, "image_url", None),
        cooking_time_min=getattr(payload, "cooking_time_min", None),
        calories_kcal=getattr(payload, "calories_kcal", None),
        cuisine=getattr(payload, "cuisine", None),
        servings=getattr(payload, "servings", None),
    )
    db.add(item)
    await db.flush()  # чтобы получить item.id

    # 2) ingredients: создаём Ingredient если нет, и связываем через ItemIngredient
    for ing in (payload.ingredients or []):
        name = ing.name.strip()
        if not name:
            continue

        existing = await db.scalar(select(Ingredient).where(Ingredient.name == name))
        if not existing:
            existing = Ingredient(name=name)
            db.add(existing)
            await db.flush()

        link = ItemIngredient(
            item_id=item.id,
            ingredient_id=existing.id,
            amount=getattr(ing, "amount", None),
        )
        db.add(link)

    # 3) steps: сохраняем в recipe_steps
    for idx, step in enumerate(payload.steps or [], start=1):
        text = (step.text or "").strip()
        if not text:
            continue
        order = step.order or idx
        db.add(
            RecipeStep(
                item_id=item.id,
                order=order,
                text=text,
            )
        )

    await db.commit()
    await db.refresh(item)
    return item


async def update_item_by_slug(db: AsyncSession, slug: str, payload):
    """
    PATCH-логика:
    - любые переданные поля обновляем
    - если payload.steps НЕ None -> полностью перезаписываем шаги
    """
    item = await db.scalar(select(Item).where(Item.slug == slug))
    if not item:
        return None

    # обновление простых полей (если присутствуют в payload)
    for field in (
        "title",
        "image_url",
        "short_description",
        "cooking_time_min",
        "calories_kcal",
        "cuisine",
        "servings",
    ):
        if hasattr(payload, field):
            val = getattr(payload, field)
            if val is not None:
                setattr(item, field, val)

    # шаги: если пришли -> заменить полностью
    if hasattr(payload, "steps") and payload.steps is not None:
        # удалить старые шаги
        await db.execute(delete(RecipeStep).where(RecipeStep.item_id == item.id))

        # добавить новые
        for idx, step in enumerate(payload.steps, start=1):
            text = (step.text or "").strip()
            if not text:
                continue
            order = step.order or idx
            db.add(RecipeStep(item_id=item.id, order=order, text=text))

    await db.commit()
    await db.refresh(item)
    return item