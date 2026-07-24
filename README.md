# Base Front

A base frontend template: a Turborepo + pnpm-workspaces monorepo with a React/Vite app and a
shared UI package (shadcn/ui primitives + design tokens). Fork this to start a new project
instead of setting up routing, theming, forms, and a component library from scratch.

## Architecture

```
apps/web                    → React + TypeScript + Vite app (port 3001)
packages/ui                 → Shared React components (shadcn/ui primitives, Tailwind v4 tokens)
packages/typescript-config  → Shared tsconfig presets
packages/eslint-config      → Shared ESLint config
```

There is no backend in this repo, and no auth. `apps/web/src/lib/apiClient.ts` is a thin
`fetch` wrapper — point `VITE_API_BASE_URL` at whatever API you build or already have, and add
your own auth on top if you need it.

## What's already wired up

- **Routing** (`react-router-dom`) — a `DashboardLayout` with sidebar navigation for everything
  under `/dashboard`.
- **Theming** (`context/ThemeContext.tsx`) — light/dark mode toggle, persisted.
- **Data fetching** (`@tanstack/react-query`) — `QueryClientProvider` already set up in `main.tsx`.
- **Forms** (`react-hook-form` + `zod`) — a `Form` component in `@base-front/ui` (the shadcn/ui
  pattern: `Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormMessage`) wired to
  `zodResolver`. See the live example at **Forms** in the sidebar, or
  `apps/web/src/components/forms/FormsPage.tsx` for the pattern to copy.
- **UI kit** (`@base-front/ui`, built on shadcn/ui) — Button, Card, Dialog, Table, Select,
  Form, and more. Browse them all at **Components** in the sidebar — grouped like a component
  library's docs site (Foundations, Forms, Data display, Overlays, Feedback).

## First-time setup

```bash
git clone <this-repo-url> my-app
cd my-app
pnpm install
cp apps/web/.env.example apps/web/.env.local   # set VITE_API_BASE_URL to your API
pnpm dev
```

Then open **http://localhost:3001** — you land straight on the dashboard, no login required.
There's no seeded backend, so calls through `apiFetch` (`apps/web/src/lib/apiClient.ts`) will
fail until you point `VITE_API_BASE_URL` at a real API.

### Prerequisites

| Tool | Version | Why |
|---|---|---|
| [Node.js](https://nodejs.org) | >= 20 | runtime |
| [pnpm](https://pnpm.io) | 10.11.0 (`npm install -g pnpm@10.11.0`) | package manager / workspaces |

## Dependencies

### `apps/web`

| Package | Purpose |
|---|---|
| `react`, `react-dom` | UI runtime (v19) |
| `react-router-dom` | Routing — `createBrowserRouter`, nested routes under `DashboardLayout` |
| `@tanstack/react-query` | Server-state fetching/caching |
| `react-hook-form` | Form state management |
| `zod` | Schema validation |
| `@hookform/resolvers` | Bridges `zod` schemas into `react-hook-form` (`zodResolver`) |
| `@base-front/ui` | The shared component library (workspace package) |
| `vite`, `@vitejs/plugin-react` | Dev server / bundler |
| `@tailwindcss/vite`, `tailwindcss` | Tailwind v4 (no config file — tokens come from `@base-front/ui`) |
| `vitest`, `@testing-library/react`, `@testing-library/dom`, `jsdom` | Testing |
| `@base-front/eslint-config`, `@base-front/typescript-config` | Shared lint/tsconfig presets (workspace packages) |

### `packages/ui`

| Package | Purpose |
|---|---|
| `@radix-ui/react-*` (dialog, select, tooltip, avatar, label, separator, switch, slot) | Unstyled, accessible primitives that shadcn/ui components wrap |
| `class-variance-authority`, `clsx`, `tailwind-merge` | Variant styling + the `cn()` class-merge helper |
| `lucide-react` | Icon set |
| `sonner` | Toast notifications (`toast()`) |
| `vaul` | Drawer primitive |
| `next-themes` | Theme class management |
| `react-hook-form` | Peer for the `Form` component's `FormField`/`FormProvider` context |

## Commands

```bash
pnpm dev          # Start the app
pnpm build        # Build all apps/packages
pnpm lint         # Lint everything
pnpm format       # Prettier write

pnpm --filter @base-front/web dev      # Run just the app
pnpm --filter @base-front/web test     # Vitest
```

## Adding a shared UI component

```bash
npx shadcn add <component> --cwd packages/ui
```

Then re-export it from `packages/ui/src/index.ts`.

## Adding a validated form

1. Define a schema: `const schema = z.object({ email: z.string().email() })`.
2. `const form = useForm({ resolver: zodResolver(schema), defaultValues: {...} })`.
3. Render each field with `FormField` / `FormItem` / `FormLabel` / `FormControl` / `FormMessage`
   from `@base-front/ui` (see `apps/web/src/components/forms/FormsPage.tsx`).

## Branches

- `main` — the template's baseline
