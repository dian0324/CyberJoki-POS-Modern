"""Support ticket router."""

from __future__ import annotations

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.support import TicketStatus
from app.schemas.support import (
    TicketCreate,
    TicketMessageCreate,
    TicketMessageRead,
    TicketRead,
    TicketStatusUpdate,
)
from app.services.support_service import SupportTicketService

router = APIRouter()


def _service(db: Session = Depends(get_db)) -> SupportTicketService:
    return SupportTicketService(db)


@router.post(
    "/tickets",
    response_model=TicketRead,
    status_code=status.HTTP_201_CREATED,
    summary="Create support ticket",
)
def create_ticket(
    payload: TicketCreate,
    service: SupportTicketService = Depends(_service),
) -> TicketRead:
    ticket = service.create(payload)
    return TicketRead.model_validate(ticket)


@router.get("/tickets", response_model=list[TicketRead], summary="List support tickets")
def list_tickets(
    status_filter: TicketStatus | None = Query(default=None, alias="status"),
    service: SupportTicketService = Depends(_service),
) -> list[TicketRead]:
    return [TicketRead.model_validate(t) for t in service.list(status=status_filter)]


@router.get(
    "/tickets/{ticket_id}",
    response_model=TicketRead,
    summary="Retrieve ticket detail",
)
def get_ticket(ticket_id: str, service: SupportTicketService = Depends(_service)) -> TicketRead:
    ticket = service.get(ticket_id)
    if ticket is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found")
    return TicketRead.model_validate(ticket)


@router.post(
    "/tickets/{ticket_id}/messages",
    response_model=TicketMessageRead,
    status_code=status.HTTP_201_CREATED,
    summary="Append a message to a ticket",
)
def add_message(
    ticket_id: str,
    payload: TicketMessageCreate,
    service: SupportTicketService = Depends(_service),
) -> TicketMessageRead:
    message = service.add_message(ticket_id, payload)
    if message is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found")
    return TicketMessageRead.model_validate(message)


@router.patch(
    "/tickets/{ticket_id}/status",
    response_model=TicketRead,
    summary="Update ticket status",
)
def update_status(
    ticket_id: str,
    payload: TicketStatusUpdate,
    service: SupportTicketService = Depends(_service),
) -> TicketRead:
    ticket = service.update_status(ticket_id, payload)
    if ticket is None:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Ticket not found")
    return TicketRead.model_validate(ticket)
