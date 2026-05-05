"""AI provider protocol."""

from __future__ import annotations

from dataclasses import dataclass
from typing import Protocol


@dataclass(slots=True)
class ChatTurn:
    role: str
    content: str


class AIProvider(Protocol):
    """Minimal contract for AI helper providers.

    Implementations may be local (fallback), OpenAI, or any other provider.
    Keeping the protocol narrow lets us swap providers without touching the
    routers / services that consume them.
    """

    name: str

    async def chat(self, history: list[ChatTurn]) -> str:  # pragma: no cover - protocol
        ...
