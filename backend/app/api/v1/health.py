from fastapi import APIRouter

from app import __version__
from app.schemas.common import Health

router = APIRouter()


@router.get("/health", response_model=Health, summary="Health check")
def health() -> Health:
    return Health(status="ok", version=__version__)
