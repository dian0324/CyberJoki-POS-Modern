"""Application settings loaded from environment / `.env` file."""

from __future__ import annotations

from functools import lru_cache
from typing import Literal

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Strongly-typed configuration for the API."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        env_prefix="",
        extra="ignore",
        case_sensitive=False,
    )

    app_name: str = "CyberJoki POS Modern"
    app_env: Literal["development", "staging", "production", "test"] = "development"
    app_debug: bool = True
    app_secret_key: str = Field(default="change-me", min_length=8)
    app_cors_origins: str = "http://localhost:5173"

    database_url: str = "postgresql+psycopg://pos:pos@localhost:5432/pos"
    redis_url: str = "redis://localhost:6379/0"

    jwt_algorithm: str = "HS256"
    jwt_access_expire_minutes: int = 720

    ai_provider: Literal["fallback", "openai"] = "fallback"
    openai_api_key: str | None = None
    openai_model: str = "gpt-4o-mini"

    @property
    def cors_origins_list(self) -> list[str]:
        return [origin.strip() for origin in self.app_cors_origins.split(",") if origin.strip()]


@lru_cache
def get_settings() -> Settings:
    return Settings()
