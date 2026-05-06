"""Product CRUD router."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.core.deps import get_current_user
from app.db.session import get_db
from app.models.user import User
from app.schemas.common import Page
from app.schemas.product import ProductCreate, ProductRead, ProductUpdate
from app.services.product_service import ProductService

router = APIRouter()


def _service(db: Session = Depends(get_db)) -> ProductService:
    return ProductService(db)


@router.get("", response_model=Page[ProductRead], summary="List products")
def list_products(
    search: str | None = Query(default=None),
    category: str | None = Query(default=None),
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=20, ge=1, le=100),
    _user: User = Depends(get_current_user),
    service: ProductService = Depends(_service),
) -> Page[ProductRead]:
    items, total = service.list(search=search, category=category, page=page, page_size=page_size)
    return Page(
        items=[ProductRead.model_validate(p) for p in items],
        total=total,
        page=page,
        page_size=page_size,
    )


@router.post(
    "",
    response_model=ProductRead,
    status_code=status.HTTP_201_CREATED,
    summary="Create product",
)
def create_product(
    payload: ProductCreate,
    _user: User = Depends(get_current_user),
    service: ProductService = Depends(_service),
) -> ProductRead:
    product = service.create(payload)
    return ProductRead.model_validate(product)


@router.get("/{product_id}", response_model=ProductRead, summary="Get product detail")
def get_product(
    product_id: str,
    _user: User = Depends(get_current_user),
    service: ProductService = Depends(_service),
) -> ProductRead:
    product = service.get(product_id)
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return ProductRead.model_validate(product)


@router.put("/{product_id}", response_model=ProductRead, summary="Update product")
def update_product(
    product_id: str,
    payload: ProductUpdate,
    _user: User = Depends(get_current_user),
    service: ProductService = Depends(_service),
) -> ProductRead:
    product = service.update(product_id, payload)
    if product is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
    return ProductRead.model_validate(product)


@router.delete(
    "/{product_id}",
    status_code=status.HTTP_204_NO_CONTENT,
    response_model=None,
    summary="Delete product",
)
def delete_product(
    product_id: str,
    _user: User = Depends(get_current_user),
    service: ProductService = Depends(_service),
) -> None:
    if not service.delete(product_id):
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Product not found")
