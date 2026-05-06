"""Database seeder — creates default admin user if not present."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.models.user import User


def seed_default_users(db: Session) -> list[str]:
    """Seed default users. Returns list of actions taken."""
    actions: list[str] = []
    defaults = [
        {
            "name": "Admin CyberJoki",
            "email": "admin@cyberjoki.com",
            "password": "admin1234",
            "is_superuser": True,
        },
        {
            "name": "Kasir Demo",
            "email": "kasir@cyberjoki.com",
            "password": "kasir1234",
            "is_superuser": False,
        },
    ]
    for data in defaults:
        existing = db.execute(select(User).where(User.email == data["email"])).scalar_one_or_none()
        if existing is None:
            user = User(
                name=data["name"],
                email=data["email"],
                hashed_password=hash_password(data["password"]),
                is_superuser=data["is_superuser"],
            )
            db.add(user)
            actions.append(f"Created user: {data['email']}")
    if actions:
        db.commit()
    return actions
