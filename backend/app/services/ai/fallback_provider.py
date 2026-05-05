"""Fallback provider used when no real AI provider is configured."""

from __future__ import annotations

from .base import AIProvider, ChatTurn

_FALLBACK_TEMPLATE = (
    "AI helper belum dikonfigurasi pada environment ini, jadi saya belum bisa "
    "menjawab pertanyaan secara cerdas. Silakan hubungi admin untuk mengatur "
    "provider AI, atau buka tab “Buat Tiket” untuk dibantu langsung oleh tim "
    "support."
)


class FallbackProvider(AIProvider):
    name = "fallback"

    async def chat(self, history: list[ChatTurn]) -> str:
        last_user = next(
            (turn.content for turn in reversed(history) if turn.role == "user"),
            None,
        )
        if last_user:
            return f"{_FALLBACK_TEMPLATE}\n\nPertanyaan kamu: “{last_user.strip()}”."
        return _FALLBACK_TEMPLATE
