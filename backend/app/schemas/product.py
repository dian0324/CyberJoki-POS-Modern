"""Pydantic schemas for products."""

from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

from app.models.product import ProductStatus


class ProductCreate(BaseModel):
    sku: str = Field(min_length=1, max_length=64)
    barcode: str | None = Field(default=None, max_length=64)
    name: str = Field(min_length=2, max_length=200)
    description: str | None = None
    category: str = Field(default="Umum", max_length=100)
    unit: str = Field(default="pcs", max_length=20)
    buy_price: float = Field(default=0, ge=0)
    sell_price: float = Field(default=0, ge=0)
    stock: int = Field(default=0, ge=0)
    min_stock: int = Field(default=0, ge=0)
    status: ProductStatus = ProductStatus.active
    is_pos_visible: bool = True


class ProductUpdate(BaseModel):
    sku: str | None = Field(default=None, min_length=1, max_length=64)
    barcode: str | None = None
    name: str | None = Field(default=None, min_length=2, max_length=200)
    description: str | None = None
    category: str | None = Field(default=None, max_length=100)
    unit: str | None = Field(default=None, max_length=20)
    buy_price: float | None = Field(default=None, ge=0)
    sell_price: float | None = Field(default=None, ge=0)
    stock: int | None = Field(default=None, ge=0)
    min_stock: int | None = Field(default=None, ge=0)
    status: ProductStatus | None = None
    is_pos_visible: bool | None = None


class ProductRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    sku: str
    barcode: str | None
    name: str
    description: str | None
    category: str
    unit: str
    buy_price: float
    sell_price: float
    stock: int
    min_stock: int
    status: ProductStatus
    is_pos_visible: bool
    created_at: datetime
    updated_at: datetime
