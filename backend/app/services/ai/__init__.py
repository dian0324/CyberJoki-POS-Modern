"""AI provider abstraction.

Use :func:`get_provider` to obtain the configured provider; consumers should
only depend on the :class:`AIProvider` protocol so providers can be swapped
without touching call sites.
"""

from .base import AIProvider, ChatTurn
from .factory import get_provider

__all__ = ["AIProvider", "ChatTurn", "get_provider"]
