"""Authentication domain operations."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import (
    create_access_token,
    create_refresh_token,
    hash_password,
    verify_password,
)
from app.models.user import User
from app.schemas.auth import LoginRequest, LoginResponse, UserRead


class AuthService:
    def __init__(self, db: Session) -> None:
        self.db = db

    def authenticate(self, payload: LoginRequest) -> LoginResponse | None:
        stmt = select(User).where(User.email == payload.email)
        user = self.db.execute(stmt).scalar_one_or_none()
        if user is None or not verify_password(payload.password, user.hashed_password):
            return None
        if not user.is_active:
            return None

        access_token = create_access_token(
            subject=user.id,
            claims={"email": user.email, "is_superuser": user.is_superuser},
        )
        refresh_token = create_refresh_token(subject=user.id)

        return LoginResponse(
            accessToken=access_token,
            refreshToken=refresh_token,
            user=UserRead.model_validate(user),
        )

    def get_user_by_id(self, user_id: str) -> User | None:
        return self.db.get(User, user_id)

    def get_user_by_email(self, email: str) -> User | None:
        stmt = select(User).where(User.email == email)
        return self.db.execute(stmt).scalar_one_or_none()

    def create_user(
        self,
        *,
        name: str,
        email: str,
        password: str,
        is_superuser: bool = False,
    ) -> User:
        user = User(
            name=name,
            email=email,
            hashed_password=hash_password(password),
            is_superuser=is_superuser,
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user
