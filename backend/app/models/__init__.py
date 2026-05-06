"""ORM model registry. Import models here so Alembic auto-discovers them."""

from .ai_chat import AiChatMessage, AiChatSession
from .audit import AuditLog
from .branch import Branch
from .product import Product
from .support import SupportTicket, SupportTicketAttachment, SupportTicketMessage
from .user import Permission, Role, RolePermission, User, UserRole

__all__ = [
    "AiChatMessage",
    "AiChatSession",
    "AuditLog",
    "Branch",
    "Permission",
    "Product",
    "Role",
    "RolePermission",
    "SupportTicket",
    "SupportTicketAttachment",
    "SupportTicketMessage",
    "User",
    "UserRole",
]
