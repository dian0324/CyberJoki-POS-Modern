"""Support ticket domain operations."""

from __future__ import annotations

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.audit import AuditLog
from app.models.support import (
    SupportTicket,
    SupportTicketMessage,
    TicketStatus,
)
from app.schemas.support import TicketCreate, TicketMessageCreate, TicketStatusUpdate


class SupportTicketService:
    def __init__(self, db: Session) -> None:
        self.db = db

    def create(self, payload: TicketCreate) -> SupportTicket:
        ticket = SupportTicket(
            subject=payload.subject,
            category=payload.category,
            priority=payload.priority,
            message=payload.message,
        )
        self.db.add(ticket)
        self.db.commit()
        self.db.refresh(ticket)
        return ticket

    def list(self, status: TicketStatus | None = None) -> list[SupportTicket]:
        stmt = select(SupportTicket).order_by(SupportTicket.created_at.desc())
        if status is not None:
            stmt = stmt.where(SupportTicket.status == status)
        return list(self.db.execute(stmt).scalars())

    def get(self, ticket_id: str) -> SupportTicket | None:
        return self.db.get(SupportTicket, ticket_id)

    def add_message(
        self, ticket_id: str, payload: TicketMessageCreate
    ) -> SupportTicketMessage | None:
        ticket = self.get(ticket_id)
        if ticket is None:
            return None
        message = SupportTicketMessage(
            ticket_id=ticket.id,
            author_name=payload.author_name,
            body=payload.body,
        )
        self.db.add(message)
        self.db.commit()
        self.db.refresh(message)
        return message

    def update_status(
        self, ticket_id: str, payload: TicketStatusUpdate, actor_name: str = "system"
    ) -> SupportTicket | None:
        ticket = self.get(ticket_id)
        if ticket is None:
            return None
        previous = ticket.status
        ticket.status = payload.status
        self.db.add(
            AuditLog(
                actor_name=actor_name,
                action="ticket.status_changed",
                resource_type="support_ticket",
                resource_id=ticket.id,
                metadata_json={
                    "from": previous.value,
                    "to": payload.status.value,
                    "note": payload.note,
                },
            )
        )
        self.db.commit()
        self.db.refresh(ticket)
        return ticket
