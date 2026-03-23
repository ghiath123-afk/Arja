# CLAUDE.md — MODU E-Store

This file provides guidance for AI assistants working on the MODU e-commerce codebase.

## Project Overview

**MODU** is a fashion e-store selling customizable caps, bags, and removable letter patches. The core experience is the "Make It You" customization flow, where customers design products via an interactive 3D viewer (FD3D). It is a **frontend-only** Next.js application with static product data and no backend integration.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS 3 + custom CSS |
| Animation | Framer Motion 11 |
| 3D | Three.js 0.169 + React Three Fiber + Drei |
| Icons | Lucide React |
| Package Manager | npm |

## Directory Structure

```
src/
├── app/
│   ├── layout.tsx        # Root layout, metadata, font imports
│   ├── page.tsx          # Home page — imports and orders all sections
│   └── globals.css       # Global CSS: custom properties, scrollbar, utility classes
├── components/           # One file per UI section (see list below)
└── data/
    └── products.ts       # Static product definitions (CAPS, BAGS, PATCH_COLORS)
```

### Components (in page render order)

| Component | Purpose |
|---|---|
| `Navbar.tsx` | Fixed nav with logo, links, cart icon, mobile hamburger |
| `HeroSection.tsx` | Landing hero with animated floating patches |
| `BestSellers.tsx` | Horizontal carousel of 8 caps with stock badges |
| `ExperienceSection.tsx` | Feature/value proposition grid |
| `Cap3DViewer.tsx` | **Interactive 3D cap customizer** (Three.js, dynamic import, no SSR) |
| `ChooseBase.tsx` | Tabbed product grid for Caps and Bags |
| `MysteryBox.tsx` | Clickable animated mystery box with reveal |
| `LiveStock.tsx` | Simulated live stock dashboard with activity feed |
| `Reviews.tsx` | Customer testimonials carousel |
| `InstagramGrid.tsx` | Social media post grid/carousel |
| `VideoSection.tsx` | Video placeholder with animated play button |
| `EmailWaitlist.tsx` | Email signup form with validation and success state |
| `Footer.tsx` | Links, social icons, payment logos, copyright |

## Development Commands

```bash
npm run dev      # Start dev server (http://localhost:3000)
npm run build    # Production build → .next/
npm start        # Serve production build
```

There is **no test runner, linter, or formatter** configured. TypeScript type checking runs implicitly via `next build`.

## Key Conventions

### React Patterns
- Every interactive component uses `"use client"` at the top.
- Functional components only — no class components.
- `Cap3DViewer` is imported with `dynamic()` and `{ ssr: false }` in `page.tsx` because Three.js requires a browser environment.
- State hooks: `useState` for UI state, `useRef` for DOM refs (carousels), `useEffect` for intervals/timers, `useCallback` for stable handlers.

### Naming
- Components: `PascalCase` (file and export name match).
- Constants: `UPPER_SNAKE_CASE` (e.g., `CAPS`, `BAGS`, `PATCH_COLORS`, `MAX_PATCHES`).
- Functions: `camelCase` (e.g., `handleSubmit`, `randomActivity`).

### Styling
- Tailwind utility classes for layout, spacing, and responsive design.
- Inline `style` props for dynamic values (colors from data, computed gradients).
- Named CSS classes in `globals.css` for complex reusable effects: `.btn-yellow`, `.btn-purple`, shimmer, gradient backgrounds.
- **Color palette:**
  - Background: `#0f0e1a` (`modu-bg`)
  - Card: `#1a1830` (`modu-card`)
  - Purple accent: `#6B21A8` (`modu-purple`)
  - Yellow CTA: `#FFD700` (`modu-yellow`)
- **Fonts:** Inter (body), Bebas Neue (display headings via `font-display` Tailwind class).

### Animation
- Use **Framer Motion** (`motion.div`, `AnimatePresence`, `whileInView`, `variants`) for all complex animations.
- Simple keyframe animations (float, shimmer) are defined in `tailwind.config.ts` and used as Tailwind classes.
- `LiveStock.tsx` uses `setInterval` inside `useEffect` to simulate activity feeds.

### Path Alias
- `@/*` maps to `./src/*` (configured in `tsconfig.json`). Use this for all internal imports.
  ```ts
  import { CAPS } from "@/data/products";
  ```

## Data Model

Defined in `src/data/products.ts`:

```ts
// Cap product
{ id, name, color, price, gradient, badge? }

// Bag product
{ id, name, color, price, gradient, badge? }

// Patch color
{ id, name, color, hex }
```

`Cap3DViewer` defines its own local constants: `CAP_COLORS` (6 entries), `PATCH_COLORS` (8 entries), `ALPHABET` (26 letters), `MAX_PATCHES = 5`.

## 3D Viewer Architecture (`Cap3DViewer.tsx`)

- Uses `<Canvas>` from `@react-three/fiber` with `OrbitControls` from `@react-three/drei`.
- `BaseballCap` component: crown (SphereGeometry), band (CylinderGeometry), rim (TorusGeometry), brim (ExtrudeGeometry with CubicBezierCurve3).
- `LetterPatch` component: raised 3D text patch using `TextGeometry` from Three.js extras.
- Up to `MAX_PATCHES` (5) patches can be placed per cap.
- Users pick a letter from the 26-letter grid and a patch color, then click "Add Patch".

## Adding New Sections

1. Create `src/components/NewSection.tsx` with `"use client"` if it has interactivity.
2. Import it in `src/app/page.tsx` and place it in the JSX in the desired order.
3. If it uses Three.js or other browser-only APIs, use `dynamic()` with `{ ssr: false }`.
4. Add any new product data to `src/data/products.ts`.
5. Add any new global color or utility classes to `globals.css` or `tailwind.config.ts`.

## Important Notes for AI Assistants

- **No backend:** All product data is static TypeScript. There is no API, database, or server actions.
- **No tests:** Do not attempt to run tests. There are none.
- **SSR caution:** Three.js and `window`/`document` usage must be inside `"use client"` components or guarded with dynamic imports — Next.js will error on SSR otherwise.
- **Simulated data:** `LiveStock.tsx` and `MysteryBox.tsx` use hardcoded/random data to simulate real-time behavior. This is intentional for the MVP.
- **`next.config.mjs`** includes `transpilePackages: ['three']` — do not remove this or Three.js will break.
- The project has no ESLint or Prettier config. Do not add them without discussion.
