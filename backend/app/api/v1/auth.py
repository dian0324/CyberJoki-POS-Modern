"""Auth router scaffold. Full login/refresh/logout flow lands in PR #6."""

from __future__ import annotations

from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel, EmailStr

from app.core.security import create_access_token

router = APIRouter()


class LoginRequest(BaseModel):
    email: EmailStr
    password: str
    remember: bool = False


class LoginUser(BaseModel):
    id: str
    name: str
    email: EmailStr
    role: str


class LoginResponse(BaseModel):
    accessToken: str
    user: LoginUser


@router.post(
    "/login",
    response_model=LoginResponse,
    summary="Stub login (returns demo user). Full auth lands in PR #6.",
)
def login(payload: LoginRequest) -> LoginResponse:
    if not payload.email or not payload.password:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Invalid credentials")

    token = create_access_token(subject=payload.email, claims={"role": "owner"})
    return LoginResponse(
        accessToken=token,
        user=LoginUser(
            id="usr-demo",
            name="Demo Owner",
            email=payload.email,
            role="Owner",
        ),
    )
