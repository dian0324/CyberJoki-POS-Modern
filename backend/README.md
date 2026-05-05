# Backend (FastAPI)

## Layout

```
app/
├── core/            settings, security, deps
├── db/              SQLAlchemy session + Base
├── models/          ORM
├── schemas/         Pydantic
├── api/v1/          routers
├── services/        domain services (incl. AI providers)
├── workers/         background jobs (scaffold)
└── main.py          FastAPI app factory
```

## Run

```bash
python -m venv .venv && source .venv/bin/activate
pip install -e '.[dev]'
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload --port 8000
```

API docs: http://localhost:8000/docs.

## Tests / quality

```bash
ruff check . && ruff format --check .
pytest -q
```
