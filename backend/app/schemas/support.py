"""Pydantic schemas for support tickets."""

from __future__ import annotations

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field

from app.models.support import TicketCategory, TicketPriority, TicketStatus


class TicketCreate(BaseModel):
    subject: str = Field(min_length=4, max_length=160)
    category: TicketCategory = TicketCategory.other
    priority: TicketPriority = TicketPriority.normal
    message: str = Field(min_length=10)


class TicketMessageCreate(BaseModel):
    body: str = Field(min_length=1)
    author_name: str = Field(min_length=1, max_length=120, default="user")


class TicketStatusUpdate(BaseModel):
    status: TicketStatus
    note: str | None = Field(default=None, max_length=500)


class TicketMessageRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    author_name: str
    body: str
    created_at: datetime


class TicketRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    subject: str
    category: TicketCategory
    priority: TicketPriority
    status: TicketStatus
    message: str
    created_at: datetime
    updated_at: datetime
