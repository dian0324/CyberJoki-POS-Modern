"""Pick an AI provider implementation based on settings."""

from __future__ import annotations

from functools import lru_cache

from app.core.settings import get_settings

from .base import AIProvider
from .fallback_provider import FallbackProvider
from .openai_provider import OpenAIProvider


@lru_cache
def get_provider() -> AIProvider:
    settings = get_settings()
    if settings.ai_provider == "openai" and settings.openai_api_key:
        return OpenAIProvider(api_key=settings.openai_api_key, model=settings.openai_model)
    return FallbackProvider()
