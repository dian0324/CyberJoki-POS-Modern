"""Product domain operations."""

from __future__ import annotations

from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.models.product import Product
from app.schemas.product import ProductCreate, ProductUpdate


class ProductService:
    def __init__(self, db: Session) -> None:
        self.db = db

    def create(self, payload: ProductCreate) -> Product:
        product = Product(**payload.model_dump())
        self.db.add(product)
        self.db.commit()
        self.db.refresh(product)
        return product

    def list(
        self,
        *,
        search: str | None = None,
        category: str | None = None,
        page: int = 1,
        page_size: int = 20,
    ) -> tuple[list[Product], int]:
        stmt = select(Product).order_by(Product.name)
        count_stmt = select(func.count()).select_from(Product)

        if search:
            pattern = f"%{search}%"
            stmt = stmt.where(Product.name.ilike(pattern) | Product.sku.ilike(pattern))
            count_stmt = count_stmt.where(Product.name.ilike(pattern) | Product.sku.ilike(pattern))

        if category:
            stmt = stmt.where(Product.category == category)
            count_stmt = count_stmt.where(Product.category == category)

        total = self.db.execute(count_stmt).scalar() or 0
        stmt = stmt.offset((page - 1) * page_size).limit(page_size)
        items = list(self.db.execute(stmt).scalars())
        return items, total

    def get(self, product_id: str) -> Product | None:
        return self.db.get(Product, product_id)

    def update(self, product_id: str, payload: ProductUpdate) -> Product | None:
        product = self.get(product_id)
        if product is None:
            return None
        update_data = payload.model_dump(exclude_unset=True)
        for field, value in update_data.items():
            setattr(product, field, value)
        self.db.commit()
        self.db.refresh(product)
        return product

    def delete(self, product_id: str) -> bool:
        product = self.get(product_id)
        if product is None:
            return False
        self.db.delete(product)
        self.db.commit()
        return True
