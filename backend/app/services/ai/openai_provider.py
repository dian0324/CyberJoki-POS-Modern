"""OpenAI-compatible provider (uses the public Chat Completions API).

This is intentionally implemented with ``httpx`` instead of the official SDK
so the dependency surface stays small and the same code can be pointed at
self-hosted OpenAI-compatible endpoints (LM Studio, vLLM, etc.).
"""

from __future__ import annotations

import httpx

from .base import AIProvider, ChatTurn


class OpenAIProvider(AIProvider):
    name = "openai"

    def __init__(self, api_key: str, model: str, base_url: str | None = None) -> None:
        self._api_key = api_key
        self._model = model
        self._base_url = base_url or "https://api.openai.com/v1"

    async def chat(self, history: list[ChatTurn]) -> str:
        payload = {
            "model": self._model,
            "messages": [{"role": t.role, "content": t.content} for t in history],
        }
        headers = {
            "Authorization": f"Bearer {self._api_key}",
            "Content-Type": "application/json",
        }
        async with httpx.AsyncClient(timeout=30.0) as client:
            res = await client.post(
                f"{self._base_url}/chat/completions",
                json=payload,
                headers=headers,
            )
            res.raise_for_status()
            data = res.json()
        return data["choices"][0]["message"]["content"]
