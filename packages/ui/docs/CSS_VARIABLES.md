# CSS Variables & Design Tokens

All CSS variables and Tailwind theme tokens are defined in a **single shared file**:

```
packages/ui/src/globals.css
```

This file is imported by every app. **Do not create CSS rules or variables inside individual apps.**

---

## How to add a new color variable

### 1. Define the value in `:root`

Open `packages/ui/src/globals.css` and add your variable inside the `:root` block:

```css
:root {
  /* existing variables... */
  --brand: oklch(0.6 0.2 250);
}
```

If the color needs a dark mode value, also add it inside `.dark`:

```css
.dark {
  /* existing variables... */
  --brand: oklch(0.4 0.2 250);
}
```

### 2. Map it in `@theme inline`

Add a `--color-*` entry so Tailwind generates utility classes:

```css
@theme inline {
  /* existing mappings... */
  --color-brand: var(--brand);
}
```

The `--color-` prefix is required. Without it, Tailwind will not generate utilities.

### 3. Use it in any component

Once mapped, all Tailwind color utilities are available across every app:

```tsx
<div className="bg-brand text-brand border-brand ring-brand" />
```

---

## Rules

### Never add CSS inside an app

Apps (`apps/web`, and any you add later) must not contain:

- CSS files with custom variables or rules
- `tailwind.config.js` / `tailwind.config.ts` overrides
- Inline `<style>` blocks that define design tokens

**Wrong** — adding a variable inside an app:
```css
/* apps/web/src/index.css  ← DO NOT DO THIS */
:root {
  --brand: blue;
}
```

**Correct** — all tokens live in the shared package:
```css
/* packages/ui/src/globals.css  ← only place for variables */
:root {
  --brand: oklch(0.6 0.2 250);
}
```

### One entry point per app

Each app imports the shared CSS once, in `main.tsx`:

```tsx
import "@base-front/ui/globals.css";
```

No other CSS imports should be needed.

---

## Reference: existing color tokens

| Token | Tailwind class | Usage |
|---|---|---|
| `--background` | `bg-background` | Page background |
| `--foreground` | `text-foreground` | Default text |
| `--primary` | `bg-primary` | Primary actions |
| `--primary-foreground` | `text-primary-foreground` | Text on primary |
| `--secondary` | `bg-secondary` | Secondary actions |
| `--muted` | `bg-muted` | Subtle backgrounds |
| `--muted-foreground` | `text-muted-foreground` | Subtle text |
| `--accent` | `bg-accent` | Highlights |
| `--destructive` | `bg-destructive` | Errors / delete |
| `--border` | `border-border` | Borders |
| `--input` | `bg-input` | Input backgrounds |
| `--ring` | `ring-ring` | Focus rings |
| `--card` | `bg-card` | Card backgrounds |
| `--fonta` | `bg-fonta` | Custom brand color |
