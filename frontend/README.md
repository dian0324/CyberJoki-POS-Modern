# Frontend (Vue 3 + Vite + TypeScript)

MVVM single-page application for CyberJoki POS Modern.

## Architecture

```
src/
├── app/                    bootstrap (router, plugins)
├── modules/                feature modules (MVVM)
│   └── <feature>/
│       ├── views/          presentational pages (.vue)
│       ├── viewmodels/     composables holding state + actions
│       ├── services/       API calls (axios)
│       ├── models/         TS types + mappers
│       └── components/     local components
├── shared/
│   ├── components/         UI primitives + layout components
│   ├── composables/        cross-module composables
│   ├── layouts/            layout wrappers
│   ├── api/                http client
│   ├── stores/             Pinia stores
│   ├── utils/
│   └── types/
└── styles/                 design tokens, global CSS
```

### MVVM rules

- `views/` import only from `viewmodels/` and `components/`.
- `viewmodels/` are composables that return `{ state, actions }`.
- `services/` are pure API wrappers (no UI state).
- `models/` are types + transformers — no behaviour.

## Scripts

```bash
pnpm dev           # dev server
pnpm build         # production build
pnpm preview       # preview built app
pnpm typecheck     # vue-tsc only
pnpm lint          # eslint
pnpm format        # prettier write
```

## Design system

CSS variables live in `src/styles/tokens.css` and Tailwind consumes them
via `tailwind.config.ts`. Use semantic Tailwind classes (`bg-primary`,
`text-text-primary`, `border-border`) — never hardcode raw hex.

Typography utilities: `text-display`, `text-h1`, `text-h2`, `text-h3`,
`text-subheading`, `text-body`, `text-caption`, `text-label`, `text-button`.

## Environment

Copy `.env.example` to `.env` and adjust `VITE_API_BASE_URL` if needed.
