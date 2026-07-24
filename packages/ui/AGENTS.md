Shared React component library. Houses shadcn/ui primitives and the `cn()` utility.

## Structure

```
src/
  components/ui/   ← shadcn primitives installed here (Button, Input, Dialog...)
  lib/
    utils.ts       ← cn() function
  globals.css      ← design tokens: CSS variables + @theme inline for Tailwind v4 (see docs/CSS_VARIABLES.md)
  index.ts         ← public API — export everything consumers need from here
```

## Adding a global shadcn component

```bash
npx shadcn add <component> --cwd packages/ui
```

Then re-export it from `src/index.ts`.

## CSS Variables & Design Tokens

See [docs/CSS_VARIABLES.md](docs/CSS_VARIABLES.md) for the full reference on adding colors, Tailwind token mapping, and rules for where CSS must live.

## Conventions

- Every public export goes through `src/index.ts`. Never import internal paths directly from consuming apps.
- Components use `cn()` from `@base-front/ui/src/lib/utils` — this is what the shadcn CLI is configured to generate.
- Do NOT put domain/business components here. Only generic UI primitives belong in this package.
- Peer dependency on React 19. Do not bundle React.
- **Forms**: `src/components/ui/form.tsx` is the shadcn/ui `Form` primitive (`Form`, `FormField`, `FormItem`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`) — a thin wrapper around `react-hook-form`'s `FormProvider`/`Controller`. It has no opinion on validation; consuming apps supply a `zod` schema via `zodResolver` when calling `useForm`.
