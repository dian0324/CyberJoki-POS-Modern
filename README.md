# CyberJoki POS Modern

Modern Point of Sale (POS) management system designed for retail, F&B, and multi-branch
operations. Built with **Vue 3 + FastAPI** with a focus on premium UI/UX,
mobile friendliness, performance, and maintainable MVVM frontend architecture.

> Status: PR #1 — Foundation. Scaffolding, design system, layout shell,
> helper bubble (UI), and core pages (Login, Dashboard, POS skeleton).
> Subsequent PRs add Products, Inventory, Purchase, Customers, Loyalty,
> PPOB, Reports, Accounting, Branches, User & Role, Settings, full Support /
> AI Chat features, and 3D scene polish.

## Tech Stack

### Frontend (`frontend/`)
- Vue 3 (Composition API) + Vite + TypeScript
- Pinia (state) + Vue Router 4 (routing)
- TailwindCSS + CSS variables (design tokens)
- Lazy-loaded ECharts (charts), TresJS / Three.js (3D), `lottie-web` (animations)
- ESLint + Prettier

### Backend (`backend/`)
- FastAPI + Pydantic v2
- SQLAlchemy 2.x + Alembic + PostgreSQL
- Redis (cache & background queues)
- Ruff + Black + isort

### Architecture
- **MVVM** on the frontend: `views/` (presentational) → `viewmodels/`
  (composables) → `services/` (API) → `models/` (types).
- **Modular monolith** on the backend: `app/api/v1/<resource>` routers,
  `app/services/<resource>` business logic, `app/models` & `app/schemas`.
- **Permission-based** + **branch-aware** menu / data scoping.
- **Design tokens** (no hardcoded colors / sizes in components).

## Getting Started

### Prerequisites
- Node.js 20+
- pnpm 9+ (`corepack enable && corepack prepare pnpm@9 --activate`)
- Python 3.11+
- Docker (for Postgres + Redis dev infra) — optional but recommended

### Quick start (dev)

```bash
# infra (postgres + redis)
docker compose up -d

# backend
cd backend
python -m venv .venv && source .venv/bin/activate
pip install -e '.[dev]'
cp .env.example .env
alembic upgrade head
uvicorn app.main:app --reload --port 8000

# frontend (in a second terminal)
cd frontend
pnpm install
cp .env.example .env
pnpm dev
```

Frontend dev server: http://localhost:5173
Backend API: http://localhost:8000 (docs at `/docs`)

## Scripts

### Frontend
| Command         | Purpose                                         |
| --------------- | ----------------------------------------------- |
| `pnpm dev`      | Start Vite dev server                           |
| `pnpm build`    | Production build (typecheck + bundle)           |
| `pnpm preview`  | Preview production build                        |
| `pnpm lint`     | ESLint check                                    |
| `pnpm lint:fix` | ESLint + Prettier autofix                       |
| `pnpm format`   | Prettier write                                  |
| `pnpm typecheck`| `vue-tsc --noEmit`                              |

### Backend
| Command           | Purpose                          |
| ----------------- | -------------------------------- |
| `ruff check .`    | Lint                             |
| `ruff format .`   | Format                           |
| `pytest`          | Run tests                        |
| `alembic upgrade head` | Run DB migrations           |

## Repository Layout

```
.
├── frontend/            Vue 3 SPA (MVVM)
├── backend/             FastAPI app
├── .github/workflows/   CI (lint, typecheck, build, tests)
├── docker-compose.yml   Local infra (postgres + redis + adminer)
├── .pre-commit-config.yaml
└── README.md
```

See [`frontend/README.md`](frontend/README.md) and
[`backend/README.md`](backend/README.md) for module-level details.

## Roadmap

- **PR #1** — Foundation (this PR): scaffolding, design system, layout
  shell, helper bubble (UI only + ticket POST), Login, Dashboard, POS
  skeleton, all 18 menu placeholders.
- **PR #2** — Products, Inventory, Transfer Stok, Stock Opname.
- **PR #3** — Purchase, Supplier, Customer, Loyalty.
- **PR #4** — PPOB, Accounting, Expense.
- **PR #5** — Reports (with background workers + export queue).
- **PR #6** — Branch, User & Role, Settings (incl. nav-mode preference).
- **PR #7** — Full AI Chat (provider abstraction + streaming) and
  Support Ticket admin views.
- **PR #8** — Polish: 3D scene tuning, dark-mode pass, perf budgets,
  e2e tests.

## License

Proprietary — CyberJoki.
