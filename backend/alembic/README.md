# Alembic migrations

Initial migrations will be generated in PR #2 once the data model stabilizes.
For PR #1, models are scaffolded but no migration is committed — the local
dev database is created on demand via SQLAlchemy `Base.metadata.create_all`
from the integration tests.

## Generating a migration

```bash
alembic revision --autogenerate -m "init schema"
alembic upgrade head
```
