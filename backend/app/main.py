"""FastAPI application factory."""

from __future__ import annotations

import uuid

from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app import __version__
from app.api.v1 import api_router
from app.core.logging import configure_logging, logger
from app.core.settings import get_settings


def create_app() -> FastAPI:
    settings = get_settings()
    configure_logging(debug=settings.app_debug)

    app = FastAPI(
        title=settings.app_name,
        version=__version__,
        debug=settings.app_debug,
        openapi_url="/api/v1/openapi.json",
        docs_url="/docs",
        redoc_url=None,
    )

    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    @app.middleware("http")
    async def request_id_middleware(request: Request, call_next):
        request_id = request.headers.get("x-request-id") or uuid.uuid4().hex
        bound = logger.bind(request_id=request_id, path=request.url.path, method=request.method)
        bound.info("request.start")
        try:
            response = await call_next(request)
        except Exception as exc:  # pragma: no cover - global guard
            bound.exception("request.error", error=str(exc))
            return JSONResponse(
                status_code=500,
                content={"detail": "internal server error", "request_id": request_id},
            )
        response.headers["X-Request-ID"] = request_id
        bound.info("request.end", status_code=response.status_code)
        return response

    app.include_router(api_router, prefix="/api/v1")

    @app.get("/", include_in_schema=False)
    def root() -> dict[str, str]:
        return {"app": settings.app_name, "version": __version__, "docs": "/docs"}

    return app


app = create_app()
