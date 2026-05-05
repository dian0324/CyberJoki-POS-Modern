"""AI chat domain operations."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.ai_chat import AiChatMessage, AiChatSession, AiMessageRole
from app.services.ai import AIProvider, ChatTurn


class AiChatService:
    def __init__(self, db: Session, provider: AIProvider) -> None:
        self.db = db
        self.provider = provider

    def list_sessions(self) -> list[AiChatSession]:
        stmt = select(AiChatSession).order_by(AiChatSession.created_at.desc())
        return list(self.db.execute(stmt).scalars())

    def get_session(self, session_id: str) -> AiChatSession | None:
        return self.db.get(AiChatSession, session_id)

    async def send(
        self, *, session_id: str | None, message: str
    ) -> tuple[AiChatSession, AiChatMessage]:
        session = self.get_session(session_id) if session_id else None
        if session is None:
            session = AiChatSession(title=message[:60] or "Percakapan baru")
            self.db.add(session)
            self.db.flush()

        self.db.add(AiChatMessage(session_id=session.id, role=AiMessageRole.user, content=message))
        self.db.flush()

        history_rows = list(
            self.db.execute(
                select(AiChatMessage)
                .where(AiChatMessage.session_id == session.id)
                .order_by(AiChatMessage.created_at)
            ).scalars()
        )
        history = [ChatTurn(role=m.role.value, content=m.content) for m in history_rows]

        reply_text = await self.provider.chat(history)

        reply = AiChatMessage(
            session_id=session.id,
            role=AiMessageRole.assistant,
            content=reply_text,
        )
        self.db.add(reply)
        self.db.commit()
        self.db.refresh(session)
        self.db.refresh(reply)
        return session, reply
