# UI — @szum-tech/design-system

This project uses `@szum-tech/design-system`. Always use semantic tokens and components from this package instead of raw Tailwind values.

## Colors — semantic tokens instead of raw Tailwind classes

| ❌ Do not use | ✅ Use instead |
|---|---|
| `text-blue-500`, `text-blue-600` | `text-primary` |
| `bg-blue-600`, `bg-blue-500` | `bg-primary` |
| `text-gray-500`, `text-gray-400` | `text-muted-foreground` |
| `bg-gray-100`, `bg-gray-50` | `bg-muted` or `bg-muted/30` |
| `text-gray-900`, `text-gray-800` | `text-foreground` |
| `bg-white` | `bg-background` or `bg-card` |
| `border-gray-200`, `border-gray-300` | `border-border` |
| `text-green-600` | `text-success` |
| `text-red-600` | `text-error` |
| `text-yellow-600` | `text-warning` |
| `hover:bg-gray-100` | `hover:bg-accent` |
| `focus:ring-blue-500` | `focus-visible:ring-ring` |

Opacity variants of tokens are allowed: `bg-primary/10`, `bg-muted/30`, `text-foreground/60`.

## Typography — DS classes (mandatory)

**Display** (hero, large section headings):
- `text-display-xl` (3→4.5rem, extrabold) — main hero
- `text-display-lg` (2.5→3.75rem, extrabold) — large hero
- `text-display-md` (2→3rem, bold) — section hero
- `text-display-sm` (1.75→2.25rem, bold) — sub-hero, large numbers

**Headings**:
- `text-heading-h1` (1.75→2rem, bold)
- `text-heading-h2` (1.375→1.5rem, semibold)
- `text-heading-h3` (1.125→1.25rem, semibold)
- `text-heading-h4` (1rem→1.125rem, semibold)

**Body**:
- `text-body-xl` (20px) / `text-body-lg` (18px) / `text-body-default` (16px)
- `text-body-sm` (14px) / `text-body-xs` (12px)

**Special**:
- `text-lead` — intro paragraph (body-xl, muted-foreground, lh 1.7)
- `text-mute` — secondary/helper (body-sm, muted-foreground)
- `text-small` — fine print (body-xs, muted-foreground)
- `text-code` — inline code (JetBrains Mono, bg-muted, rounded)
- `text-blockquote` — blockquote (left border, muted-foreground)

**Forbidden as the sole text class**: `text-xl`, `text-2xl`, `text-3xl`, `text-sm`, `text-xs`, `text-lg`, `font-bold`, `font-medium` — replace with DS classes. Supplementary `font-semibold` and `font-poppins` are OK.

## DS components

The component list and each component's API ship with the installed version: read
`node_modules/@szum-tech/design-system/agent/index.md`, then the component's file in `agent/components/`.
Import from `@szum-tech/design-system` or its subpaths (`/components/<name>`, `/icons`, `/utils`, `/hooks`).

Never import directly from `@radix-ui/*` — always use the DS wrapper.

A `text-heading-*` / `text-display-*` class on `CardTitle` or `DialogTitle` loses to the component's own font size;
put it on an element inside the title.

`cn()` reads `text-body-*` / `text-heading-*` as a color and drops it when a `text-<color>` class follows. Do not pass
both to a component that merges `className`, such as `Markdown`.

## cn() — class merging

```typescript
import { cn } from "@szum-tech/design-system/utils";
className={cn("base-classes", conditional && "extra-class", className)}
```

Always use `cn()` when merging classes conditionally or when a component accepts a `className` prop.
