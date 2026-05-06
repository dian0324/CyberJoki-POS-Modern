"""API v1 router registry."""

from fastapi import APIRouter

from . import ai_chat, auth, health, products, support

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(auth.router, prefix="/auth", tags=["auth"])
api_router.include_router(support.router, prefix="/support", tags=["support"])
api_router.include_router(ai_chat.router, prefix="/ai", tags=["ai"])
api_router.include_router(products.router, prefix="/products", tags=["products"])

__all__ = ["api_router"]
