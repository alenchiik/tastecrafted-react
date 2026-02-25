from __future__ import annotations

from datetime import datetime
from typing import List, Optional

from sqlalchemy import (
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    String,
    UniqueConstraint,
    func,
    Text,
)
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.database.base import Base

import enum


class UserRole(str, enum.Enum):
    basic = "basic"
    admin = "admin"
    superadmin = "superadmin"
    
class User(Base):
    __tablename__ = "users"
    __table_args__ = {"comment": "Пользователи"}

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True,
        comment="Идентификатор",
    )

    email: Mapped[str] = mapped_column(
        String(320),
        unique=True,
        index=True,
        nullable=False,
        comment="Email пользователя",
    )

    password_hash: Mapped[str] = mapped_column(
        String(255),
        nullable=False,
        comment="Хэш пароля",
    )

    name: Mapped[str] = mapped_column(
        String(120),
        nullable=False,
        comment="Имя пользователя",
    )

    role: Mapped[str] = mapped_column(
        String(20),
        nullable=False,
        server_default=UserRole.basic.value,
        comment="Роль пользователя: basic/admin/superadmin",
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
        comment="Дата создания",
    )

    favorites: Mapped[List["Favorite"]] = relationship(
        "Favorite",
        back_populates="user",
        cascade="all, delete-orphan",
    
    )
    
    avatar_url: Mapped[str | None] = mapped_column(
    String(500),
    nullable=True,
    comment="URL аватара пользователя",
    )


class Item(Base):
    __tablename__ = "items"
    __table_args__ = {"comment": "Рецепты и напитки"}

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True,
        comment="Идентификатор",
    )

    type: Mapped[str] = mapped_column(
        String(20),
        index=True,
        nullable=False,
        comment="Тип: recipe или drink",
    )

    title: Mapped[str] = mapped_column(
        String(200),
        nullable=False,
        comment="Название",
    )

    slug: Mapped[str] = mapped_column(
        String(220),
        unique=True,
        index=True,
        nullable=False,
        comment="Slug для URL",
    )

    short_description: Mapped[Optional[str]] = mapped_column(
        String(500),
        nullable=True,
        comment="Короткое описание",
    )

    image_url: Mapped[Optional[str]] = mapped_column(
        String(500),
        nullable=True,
        comment="Ссылка на изображение",
    )

    cooking_time_min: Mapped[Optional[int]] = mapped_column(
        Integer,
        nullable=True,
        comment="Время приготовления (мин)",
    )

    servings: Mapped[Optional[int]] = mapped_column(
        Integer,
        nullable=True,
        comment="Кол-во порций",
    )

    calories_kcal: Mapped[Optional[int]] = mapped_column(
        Integer,
        nullable=True,
        comment="Ккал на порцию",
    )

    is_published: Mapped[bool] = mapped_column(
        Boolean,
        nullable=False,
        server_default="true",
        comment="Опубликовано ли",
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
        comment="Дата создания",
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        onupdate=func.now(),
        nullable=False,
        comment="Дата обновления",
    )

    favorites: Mapped[List["Favorite"]] = relationship(
        "Favorite",
        back_populates="item",
        cascade="all, delete-orphan",
    )
    cuisine: Mapped[Optional[str]] = mapped_column(
        String(60),
        nullable=True,
        comment="Кухня (итальянская/грузинская/и т.д.)",
    )
    
    ingredients: Mapped[List["ItemIngredient"]] = relationship(
        "ItemIngredient",
        back_populates="item",
        cascade="all, delete-orphan",
    )
    steps: Mapped[list["RecipeStep"]] = relationship(
    "RecipeStep",
    back_populates="item",
    cascade="all, delete-orphan",
    order_by="RecipeStep.order",
    )

class RecipeStep(Base):
    __tablename__ = "recipe_steps"
    __table_args__ = {"comment": "Шаги приготовления рецепта"}

    id: Mapped[int] = mapped_column(Integer, primary_key=True, autoincrement=True)

    item_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("items.id", ondelete="CASCADE"),
        index=True,
        nullable=False,
        comment="ID рецепта",
    )

    order: Mapped[int] = mapped_column(
        Integer,
        nullable=False,
        default=1,
        comment="Порядок шага",
    )

    text: Mapped[str] = mapped_column(
        Text,
        nullable=False,
        comment="Текст шага",
    )

    created_at: Mapped[datetime] = mapped_column(
        nullable=False,
        server_default=func.now(),
    )

    item: Mapped["Item"] = relationship("Item", back_populates="steps")

class Favorite(Base):
    __tablename__ = "favorites"
    __table_args__ = (
        UniqueConstraint("user_id", "item_id", name="uq_favorites_user_item"),
        {"comment": "Избранные рецепты/напитки пользователя"},
    )

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True,
        comment="Идентификатор",
    )

    user_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        comment="Связь с User",
    )

    item_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("items.id", ondelete="CASCADE"),
        nullable=False,
        comment="Связь с Item",
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
        comment="Дата добавления в избранное",
    )

    user: Mapped["User"] = relationship(
        "User",
        back_populates="favorites",
    )

    item: Mapped["Item"] = relationship(
        "Item",
        back_populates="favorites",
    )
    
class Ingredient(Base):
    __tablename__ = "ingredients"
    __table_args__ = {"comment": "Ингредиенты"}

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True,
        comment="Идентификатор",
    )

    name: Mapped[str] = mapped_column(
        String(120),
        unique=True,
        index=True,
        nullable=False,
        comment="Название ингредиента",
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        server_default=func.now(),
        nullable=False,
        comment="Дата создания",
    )

    items: Mapped[List["ItemIngredient"]] = relationship(
        "ItemIngredient",
        back_populates="ingredient",
        cascade="all, delete-orphan",
    )


class ItemIngredient(Base):
    __tablename__ = "item_ingredients"
    __table_args__ = {"comment": "Связь рецептов и ингредиентов"}

    id: Mapped[int] = mapped_column(
        Integer,
        primary_key=True,
        autoincrement=True,
        comment="Идентификатор",
    )

    item_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("items.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
        comment="Связь с Item",
    )

    ingredient_id: Mapped[int] = mapped_column(
        Integer,
        ForeignKey("ingredients.id", ondelete="CASCADE"),
        nullable=False,
        index=True,
        comment="Связь с Ingredient",
    )

    amount: Mapped[Optional[str]] = mapped_column(
        String(80),
        nullable=True,
        comment="Количество (например 200 г, 1 шт)",
    )

    item: Mapped["Item"] = relationship("Item", back_populates="ingredients")
    ingredient: Mapped["Ingredient"] = relationship("Ingredient", back_populates="items")