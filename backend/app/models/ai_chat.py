"""AI chat session + message models."""

from __future__ import annotations

import enum

from sqlalchemy import Enum, ForeignKey, Index, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base, TimestampMixin, UUIDPkMixin


class AiMessageRole(str, enum.Enum):
    user = "user"
    assistant = "assistant"
    system = "system"


class AiChatSession(UUIDPkMixin, TimestampMixin, Base):
    __tablename__ = "ai_chat_sessions"

    user_id: Mapped[str | None] = mapped_column(
        String(36), ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True
    )
    title: Mapped[str] = mapped_column(String(160), nullable=False, default="Percakapan baru")

    messages: Mapped[list[AiChatMessage]] = relationship(
        "AiChatMessage",
        back_populates="session",
        cascade="all, delete-orphan",
        order_by="AiChatMessage.created_at",
    )


class AiChatMessage(UUIDPkMixin, TimestampMixin, Base):
    __tablename__ = "ai_chat_messages"
    __table_args__ = (Index("ix_ai_chat_messages_session_created_at", "session_id", "created_at"),)

    session_id: Mapped[str] = mapped_column(
        String(36),
        ForeignKey("ai_chat_sessions.id", ondelete="CASCADE"),
        nullable=False,
    )
    role: Mapped[AiMessageRole] = mapped_column(
        Enum(AiMessageRole, name="ai_message_role"),
        nullable=False,
    )
    content: Mapped[str] = mapped_column(Text, nullable=False)

    session: Mapped[AiChatSession] = relationship("AiChatSession", back_populates="messages")
