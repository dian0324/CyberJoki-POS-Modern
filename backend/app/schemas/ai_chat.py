"""Pydantic schemas for AI chat."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

from app.models.ai_chat import AiMessageRole


class AiChatRequest(BaseModel):
    model_config = ConfigDict(populate_by_name=True)

    session_id: str | None = Field(default=None, validation_alias="sessionId")
    message: str = Field(min_length=1, max_length=4000)


class AiChatMessageRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    role: AiMessageRole
    content: str
    created_at: datetime


class AiChatResponse(BaseModel):
    session_id: str = Field(serialization_alias="sessionId")
    reply: AiChatMessageRead

    model_config = ConfigDict(populate_by_name=True)


class AiChatSessionRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    title: str
    created_at: datetime


class AiChatSessionDetail(AiChatSessionRead):
    messages: list[AiChatMessageRead]
