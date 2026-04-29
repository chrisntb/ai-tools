# Svelte App Comparison: `claude_scaffold_created` vs `claude_skeleton_created`

Two Svelte web apps for a Slurm AI dashboard. `claude_scaffold_created` was generated entirely from scratch by the Opus model. `claude_skeleton_created` was created by Claude starting from a basic app built using the recommended Svelte starting point.

---

## TL;DR

| Dimension | `claude_scaffold_created` | `claude_skeleton_created` |
|-----------|--------------------------|--------------------------|
| Origin | Generated from scratch by Opus | Claude built on a human-created skeleton |
| Source files | ~31 | ~18 |
| Dependencies | 58 | 13 |
| npm scripts | 18 | 5 |
| Testing | Vitest + Playwright | None |
| Linting | ESLint + Prettier | None |
| Component library | shadcn-svelte + bits-ui | bits-ui only |
| Theme handling | mode-watcher (production-grade) | Custom localStorage toggle |
| Type system | Dedicated `types.ts`, 20+ interfaces | Inline types in mock file |
| Helper utilities | `helpers.ts` with 5+ functions | `cn()` only |
| Estimated completeness | 85/100 | 50/100 |

---

## Directory Structure

### `claude_scaffold_created`
```
src/
├── lib/
│   ├── components/ui/
│   │   ├── badge/
│   │   ├── button/
│   │   ├── card/         (6 subcomponents)
│   │   ├── separator/
│   │   ├── table/        (9 subcomponents)
│   │   └── tabs/         (4 subcomponents)
│   ├── vitest-examples/  (test infrastructure)
│   ├── helpers.ts
│   ├── mock-data.ts
│   └── types.ts
└── routes/
    ├── +layout.svelte
    ├── +page.svelte      (dashboard)
    ├── accounts/
    ├── clusters/
    ├── diagnostics/
    ├── jobs/
    ├── licenses/
    ├── nodes/
    ├── partitions/
    ├── qos/
    ├── reservations/
    ├── tres/
    ├── users/
    └── wckeys/
```

### `claude_skeleton_created`
```
src/
├── lib/
│   ├── components/
│   │   ├── ui/
│   │   │   ├── badge/
│   │   │   ├── button/
│   │   │   ├── card/     (5 subcomponents)
│   │   │   └── table/    (7 subcomponents)
│   │   └── theme-toggle.svelte
│   ├── data/
│   │   └── mock.ts
│   └── utils.ts
└── routes/
    ├── +layout.svelte
    ├── +page.svelte      (dashboard)
    ├── accounts/
    ├── associations/     (skeleton only)
    ├── clusters/
    ├── jobs/
    ├── licenses/
    ├── nodes/
    ├── partitions/
    ├── qos/
    ├── reservations/
    ├── tres/
    ├── users/
    └── wckeys/
```

**Routes unique to each:**
- `diagnostics/` — scaffold only
- `associations/` — skeleton only

---

## Dependencies & Tooling

### `claude_scaffold_created` (`package.json` name: `slurm-ai-svelte-app`)

58 total dependencies including:

- **UI:** `shadcn-svelte`, `bits-ui`, `@lucide/svelte`, `@tailwindcss/forms`, `@tailwindcss/typography`
- **Styling:** `tw-animate-css`, `tailwind-variants`, `tailwind-merge`, `@fontsource-variable/inter`
- **Theme:** `mode-watcher`
- **Testing:** `vitest`, `@vitest/browser-playwright`, `vitest-browser-svelte`
- **Linting:** `eslint`, `@eslint/js`, `eslint-plugin-svelte`, `prettier`, `prettier-plugin-svelte`
- **Dates:** `@internationalized/date`

npm scripts:
```
dev, build, preview, check, check:watch,
lint, format, test, test:unit, test:integration, prepare, ...
```

### `claude_skeleton_created` (`package.json` name: `claude_skeleton_created`)

13 total dependencies:

- **UI:** `bits-ui`, `lucide-svelte`, `tailwind-variants`, `tailwind-merge`
- No testing framework, no linting, no formatting tools, no mode-watcher

npm scripts:
```
dev, build, check, preview, prepare
```

---

## Type System & Code Organization

### Scaffold — well separated concerns

`src/lib/types.ts` defines 20+ TypeScript interfaces:
- `Node`, `Job`, `Partition`, `Account`, `User`, `QOS`, `Reservation`, `TRES`, `License`, `WCKey`, etc.
- `NoVal` interface for SLURM's `{number, set, infinite}` tuple type

`src/lib/helpers.ts` — reusable utility functions:
- `formatMemory(mb)` — converts MB to TB/GB/MB
- `formatMinutes(min)` — converts minutes to `"2d 3h"` style strings
- `noValDisplay(val)` — renders SLURM's NoVal as "∞", a number, or "set"
- `formatTimestamp(epoch)` — epoch to readable date
- `stateColor(state)` — maps job/node states to badge color variants

### Skeleton — combined in one place

Types defined inline in `src/lib/data/mock.ts` (848 lines). Utility functions also in mock.ts:
- `formatMemory()`, `formatEpoch()`, `formatCpuSeconds()`, `formatNoVal()`

`src/lib/utils.ts` contains only `cn()` for class merging.

The skeleton's approach is simpler to navigate for a single developer but harder to maintain as the codebase grows.

---

## Component Architecture

### UI Components

| Component | Scaffold | Skeleton |
|-----------|----------|----------|
| Badge | ✓ | ✓ |
| Button | ✓ (shadcn-svelte) | ✓ |
| Card | ✓ 6 subcomponents | ✓ 5 subcomponents |
| Table | ✓ 9 subcomponents | ✓ 7 subcomponents |
| Separator | ✓ | ✗ |
| Tabs | ✓ 4 subcomponents | ✗ |
| Theme toggle | Built into layout via mode-watcher | Custom `theme-toggle.svelte` |

Scaffold uses **shadcn-svelte** to pull in pre-built, tested component patterns. Skeleton uses **bits-ui** primitives directly with less structure.

### Theme Toggle

**Scaffold:** Uses `mode-watcher` — a library that handles system preference detection, `localStorage` persistence, and cross-tab sync automatically. The toggle is embedded in the sidebar footer.

**Skeleton:** A hand-rolled `theme-toggle.svelte` component that cycles `light → dark → system → light` with SVG icons, persisting to `localStorage` manually. More transparent but more fragile.

---

## Layout & Navigation

### Scaffold sidebar
- Collapsible with animated width transition (`w-60` ↔ `w-14`)
- 4 navigation groups: Overview, Resources, Accounting, System
- Sidebar footer includes user avatar, sign-out button, theme toggle, cluster/version info
- Icons from `@lucide/svelte`
- `aria-label` attributes and `sr-only` spans for screen readers

### Skeleton layout
- Collapsible sidebar (full hide with `transition-all`)
- 3 navigation groups: no label, Resources, Accounting
- Separate top header bar with hamburger toggle, cluster info, theme toggle
- Icons from `lucide-svelte`
- Minimal accessibility consideration

---

## Dashboard Page

### Scaffold dashboard
- 4 stat cards: Nodes (with state breakdown badges), Jobs (running/pending), CPU %, Memory (formatted GB + progress bar)
- 2-column grid: Running Jobs card, Partitions card
- Conditional Reservations card (only rendered if reservations exist)
- Uses `formatMemory()` helper from `helpers.ts`

### Skeleton dashboard
- 4 stat cards: Total Nodes (with state badges), Active Jobs (with state badges), CPU %, Memory GB
- 2-column grid: Partitions (table), Reservations (table)
- Additional 2-column grid: Accounts list, Users list
- Formatting utilities defined inline in mock.ts and used at data layer

The skeleton dashboard is actually broader — showing more entities — while the scaffold focuses on resource utilization.

---

## Pages Comparison

| Page | Scaffold | Skeleton | Notes |
|------|----------|----------|-------|
| Dashboard | Stats + running jobs + partitions | Stats + partitions + reservations + accounts + users | Skeleton shows more |
| Jobs | Tabbed filter (All/Running/Pending/etc.), 11-column table | Simple grid cards | Scaffold more sophisticated |
| Nodes | 9-column table, progress bars, helpers | Similar table, includes arch column | Similar |
| Accounts | Table with details | Table with expanded grid | Similar |
| Clusters | ✓ | ✓ | Similar |
| Diagnostics | ✓ | ✗ | Scaffold only |
| Associations | ✗ | ✓ | Skeleton only |
| Partitions, QOS, Reservations, TRES, Licenses, WCKeys, Users | ✓ | ✓ | Both present |

The scaffold's Jobs page is the most notable difference: it uses the Tabs component to filter by job state with live counts per tab — a polished UX feature absent from the skeleton.

---

## Styling

### Scaffold (`layout.css` — 141 lines)
- Imports: `tailwindcss`, `tw-animate-css`, `shadcn-svelte/tailwind.css`, Inter variable font
- 70+ CSS variables using OKLCH color space
- Variables for core UI, sidebar, and chart colors
- Dark mode via `@custom-variant`
- `@plugin` directives for forms and typography

### Skeleton (`layout.css` — 78 lines)
- Imports: `tailwindcss` only
- Uses `@theme` block (Tailwind v4 syntax)
- Fewer variables, system font stack
- No animation library, no typography/forms plugins

The scaffold has a proper design system. The skeleton is minimal but uses the cleaner Tailwind v4 `@theme` API.

---

## Configuration

| File | Scaffold | Skeleton |
|------|----------|----------|
| `svelte.config.js` | Alias config (`@/*`) | Minimal (adapter only) |
| `vite.config.ts` | 36 lines, Playwright browser test setup | 5 lines, plugins only |
| `eslint.config.js` | ✓ 45 lines (TS + Svelte + Prettier) | ✗ Not present |
| `tsconfig.json` | Strict mode | Strict mode |

---

## Testing

**Scaffold:** Vitest configured with two test projects — browser (Playwright) and server. `requireAssertions: true` enforces meaningful tests. Example tests included in `src/lib/vitest-examples/`.

**Skeleton:** No testing infrastructure at all.

---

## Svelte 5 Patterns

Both apps use Svelte 5 rune syntax consistently:
- `$props()` for component props
- `$state()` for reactive state
- `$derived` for computed values

Neither app has notable issues with Svelte 5 usage.

---

## Summary Assessment

### `claude_scaffold_created` — Production-ready scaffold

Strengths:
- Full development toolchain (test, lint, format, type-check)
- Professional component library via shadcn-svelte
- Clean separation of types, helpers, components, pages, tests
- Proper theme handling with mode-watcher
- Accessibility features (aria labels, sr-only)
- More polished UX on key pages (tabbed Jobs filter)

Gaps:
- No real API integration (mock data only, as expected for a prototype)
- No error boundary or error logging

### `claude_skeleton_created` — Minimal working foundation

Strengths:
- Simpler to understand at a glance — fewer layers of abstraction
- Broader dashboard (shows more Slurm entities)
- Uses cleaner Tailwind v4 `@theme` syntax
- Associations page not in scaffold
- Fewer dependencies = easier auditing

Gaps:
- No testing, no linting, no formatting tooling
- Types and utilities mixed into data file
- Missing component primitives (Tabs, Separator)
- No accessibility consideration
- Theme toggle is hand-rolled and fragile

### Which approach produces better output?

For a production project, the **scaffold** approach (model generating everything from scratch) produced significantly more complete tooling. For a quick prototype or a developer who wants to stay close to the metal, the **skeleton** is easier to follow and extend manually.

The scaffold is roughly **4–5× more complete** in terms of development infrastructure, while the skeleton is about **half the size** with simpler, more transparent code.
