"""Auth router — login, refresh, me."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.deps import get_current_user
from app.core.security import create_access_token, create_refresh_token, decode_token_safe
from app.db.session import get_db
from app.models.user import User
from app.schemas.auth import LoginRequest, LoginResponse, RefreshRequest, UserRead
from app.services.auth_service import AuthService

router = APIRouter()


def _service(db: Session = Depends(get_db)) -> AuthService:
    return AuthService(db)


@router.post("/login", response_model=LoginResponse, summary="Login with email & password")
def login(
    payload: LoginRequest,
    service: AuthService = Depends(_service),
) -> LoginResponse:
    result = service.authenticate(payload)
    if result is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Email atau password salah",
        )
    return result


@router.post("/refresh", response_model=LoginResponse, summary="Refresh access token")
def refresh(
    payload: RefreshRequest,
    service: AuthService = Depends(_service),
) -> LoginResponse:
    token_data = decode_token_safe(payload.refresh_token)
    if token_data is None or token_data.get("type") != "refresh":
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid or expired refresh token",
        )
    user = service.get_user_by_id(token_data["sub"])
    if user is None or not user.is_active:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found or inactive",
        )
    access_token = create_access_token(
        subject=user.id,
        claims={"email": user.email, "is_superuser": user.is_superuser},
    )
    new_refresh = create_refresh_token(subject=user.id)
    return LoginResponse(
        accessToken=access_token,
        refreshToken=new_refresh,
        user=UserRead.model_validate(user),
    )


@router.get("/me", response_model=UserRead, summary="Get current authenticated user")
def me(current_user: User = Depends(get_current_user)) -> UserRead:
    return UserRead.model_validate(current_user)
