"""AI chat router."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.ai_chat import (
    AiChatMessageRead,
    AiChatRequest,
    AiChatResponse,
    AiChatSessionDetail,
    AiChatSessionRead,
)
from app.services.ai import get_provider
from app.services.ai_chat_service import AiChatService

router = APIRouter()


def _service(db: Session = Depends(get_db)) -> AiChatService:
    return AiChatService(db, provider=get_provider())


@router.post("/chat", response_model=AiChatResponse, summary="Send a message to the AI helper")
async def chat(
    payload: AiChatRequest,
    service: AiChatService = Depends(_service),
) -> AiChatResponse:
    session, reply = await service.send(session_id=payload.session_id, message=payload.message)
    return AiChatResponse(
        session_id=session.id,
        reply=AiChatMessageRead.model_validate(reply),
    )


@router.get(
    "/chat/sessions",
    response_model=list[AiChatSessionRead],
    summary="List AI chat sessions",
)
def list_sessions(service: AiChatService = Depends(_service)) -> list[AiChatSessionRead]:
    return [AiChatSessionRead.model_validate(s) for s in service.list_sessions()]


@router.get(
    "/chat/sessions/{session_id}",
    response_model=AiChatSessionDetail,
    summary="Retrieve an AI chat session with its messages",
)
def session_detail(
    session_id: str, service: AiChatService = Depends(_service)
) -> AiChatSessionDetail:
    session = service.get_session(session_id)
    if session is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found")
    return AiChatSessionDetail(
        id=session.id,
        title=session.title,
        created_at=session.created_at,
        messages=[AiChatMessageRead.model_validate(m) for m in session.messages],
    )
