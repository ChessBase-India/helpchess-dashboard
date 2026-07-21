# HelpChess Dashboard Developer Guide

## Commands
- **Start Development Server**: `yarn dev`
- **Build Application**: `yarn build`
- **Run Linter**: `yarn lint`
- **Format Code**: `yarn format`

## Tech Stack & Architecture
- **Framework**: Next.js (App Router). Dashboard pages are located in `src/app/(dashboard)/`
- **UI Library**: shadcn/ui components located in `src/components/ui/`
- **Styling**: Tailwind CSS v4 configured in `src/app/globals.css` 
- **Primary Color**: Purple theme (`#6000fc` / `oklch(0.42 0.31 293)`)
- **Icons**: `lucide-react` 
- **State Management**: Zustand stores located in `src/stores/`
- **Dark Mode**: `next-themes` using `class` attribute strategy
- **Toasts**: `sonner` via `toast` helper

## Code Conventions
- Enforce strict typing with TypeScript
- All statements must use block curly braces (enforced by `curly` lint rule)
- Use path aliases: `@/components/*`, `@/lib/*`, `@/hooks/*`, `@/stores/*`
- Prefer functional components and React Hooks

## Modern Web Best Practices
- **CSS Transitions**: Prefer animating GPU-accelerated properties (`opacity`, `transform` properties like `translate`, `scale`, `rotate`) to keep animations on the compositor thread.
- **Accessibility (A11y)**: Do not use CSS pseudo-element `content` to convey meaningful text (WCAG accessibility). Keep labels/instructions in the DOM.
- **Hydration Safety**: Defer client-only checks (like window/viewport queries) inside `useEffect` or via async microtasks (`setTimeout`) to prevent SSR hydration mismatches.
- **Color Spaces**: When mixing or defining gradients, utilize standard color configurations to ensure colors stay within the device gamut.
