# Per-Container Theming with TORCH Glare Color System

## Overview

This document describes an approach for applying different themes to different sections of the same page using the TORCH Glare color system. Instead of theming only at the global (`<html>`) level, we can scope themes to individual containers using the `data-theme` attribute.

**Use case:** A layout where the sidebar follows the global theme, but the page content area uses a different theme (e.g., always light when the global theme is set to "System/Default").

---

## How the Color System Works Today

The TORCH Glare color system uses three layers of CSS variables:

### Layer 1: Base Color Palette (defined in `glare-torch-mode`)
Raw color values defined on `:root`:
```css
:root {
  --black-1000: #000;
  --white-00: #fff;
  --black-900: #131415;
  /* ... hundreds of raw colors */
}
```

### Layer 2: Theme-Specific Mapping (defined in `mapping-color-system-v4`)
Maps semantic variable names based on `data-theme` attribute:
```css
[data-theme="dark"] {
  --background-system-body-base: var(--background-system-dark-body-base); /* → #000 */
  --content-system-global-primary: var(--content-system-dark-action-primary); /* → light text */
}

[data-theme="light"] {
  --background-system-body-base: var(--background-system-light-body-base); /* → #fff */
  --content-system-global-primary: var(--content-system-light-global-primary); /* → dark text */
}
```

These selectors are **not** scoped to `html` — they use `[data-theme="light"]` which matches **any** element with that attribute.

### Layer 3: Tailwind Utility Bridge (defined in `tailwindVars.css`)
Bridges the theme variables to Tailwind's `--color-*` namespace so utility classes work:
```css
/* @layer theme — on :root */
:root {
  --color-background-system-body-base: var(--background-system-body-base);
  --color-content-system-global-primary: var(--content-system-global-primary);
  /* ... */
}
```

Tailwind utility classes reference these:
```css
.bg-background-system-body-base {
  background-color: var(--color-background-system-body-base);
}
```

---

## The Problem

When you place `data-theme="light"` on a nested container (not `<html>`), **Layer 2 works correctly** — the semantic variables (`--background-system-body-base`, etc.) are re-mapped to light values on that container.

However, **Layer 3 breaks**. The `--color-*` variables are only defined on `:root` inside `@layer theme`. When `:root` computes `--color-background-system-body-base: var(--background-system-body-base)`, the resolved value is inherited by all children. The nested container's updated `--background-system-body-base` is ignored because `--color-*` was already resolved at the `:root` level.

```
html (data-theme="dark")
  ├── --background-system-body-base: #000          ← Layer 2 ✓
  ├── --color-background-system-body-base: #000     ← Layer 3, resolved here
  │
  └── main (data-theme="light")
        ├── --background-system-body-base: #fff     ← Layer 2 ✓ (re-mapped)
        ├── --color-background-system-body-base: #000 ← Layer 3 ✗ (inherited from :root, NOT re-resolved)
        │
        └── .bg-background-system-body-base → uses --color-* → still #000 ✗
```

**Result:** Tailwind utility classes like `bg-background-system-body-base` do not respond to nested `data-theme` attributes.

---

## The Fix

Re-declare all `--color-*` variables on any element with `[data-theme]`. This forces the browser to re-resolve the `var()` references at the container level instead of inheriting pre-resolved values from `:root`.

### CSS Addition (in `globals.css` or as a plugin fix)

```css
[data-theme] {
  --color-background-system-body-base: var(--background-system-body-base);
  --color-background-system-body-primary: var(--background-system-body-primary);
  --color-background-system-body-secondary: var(--background-system-body-secondary);
  --color-background-system-body-tertiary: var(--background-system-body-tertiary);
  --color-background-system-state-negative: var(--background-system-state-negative);
  --color-background-system-action-primary-hover: var(--background-system-action-primary-hover);
  --color-background-system-action-primary-selected: var(--background-system-action-primary-selected);
  --color-background-system-action-secondary-hover: var(--background-system-action-secondary-hover);
  --color-border-system-global-primary: var(--border-system-global-primary);
  --color-border-system-action-primary-hover: var(--border-system-action-primary-hover);
  --color-border-system-action-field-hover-selected: var(--border-system-action-field-hover-selected);
  --color-content-system-global-primary: var(--content-system-global-primary);
  --color-content-system-global-secondary: var(--content-system-global-secondary);
  --color-content-system-global-disabled: var(--content-system-global-disabled);
  --color-content-system-action-primary-hover: var(--content-system-action-primary-hover);
  --color-background-presentation-body-primary: var(--background-presentation-body-primary);
  --color-background-presentation-form-base: var(--background-presentation-form-base);
  --color-background-presentation-action-primary: var(--background-presentation-action-primary);
  --color-background-presentation-state-success-primary: var(--background-presentation-state-success-primary);
  --color-background-presentation-table-row-hover: var(--background-presentation-table-row-hover);
  --color-border-presentation-global-primary: var(--border-presentation-global-primary);
  --color-content-presentation-global-primary: var(--content-presentation-global-primary);
  --color-content-presentation-global-secondary: var(--content-presentation-global-secondary);
  --color-content-presentation-state-success: var(--content-presentation-state-success);
}
```

> **Note:** This list only covers the variables used in this test project. The full fix in `mapping-color-system-v4` or `tailwindVars.css` should include **all** `--color-*` variables.

### After the Fix

```
html (data-theme="dark")
  ├── --background-system-body-base: #000
  ├── --color-background-system-body-base: #000     ← re-resolved on [data-theme]
  │
  └── main (data-theme="light")
        ├── --background-system-body-base: #fff      ← Layer 2 ✓
        ├── --color-background-system-body-base: #fff ← re-resolved on [data-theme] ✓
        │
        └── .bg-background-system-body-base → uses --color-* → #fff ✓
```

---

## Implementation Example

### Using One Color System with Per-Container Theme

Instead of using separate color systems (system vs presentation) for different areas, use the **same** color system everywhere and control appearance via `data-theme` on containers:

```tsx
// page.tsx
const { theme } = useTheme();
const pageTheme = theme === "default" ? "light" : theme;

<Layout>
  {/* Sidebar — inherits global data-theme from <html> */}
  <SideBar>...</SideBar>

  {/* Page content — has its own data-theme */}
  <Body data-theme={pageTheme}>
    <div className="bg-background-system-body-base text-content-system-global-primary">
      {/* All children use the same system color tokens */}
      {/* Colors automatically adapt based on the container's data-theme */}
    </div>
  </Body>
</Layout>
```

### Theme Behavior Matrix

| User Selection | `<html>` data-theme | Page Container data-theme | Sidebar Appearance | Page Appearance |
|---|---|---|---|---|
| Dark | `dark` | `dark` | Dark | Dark |
| Light | `light` | `light` | Light | Light |
| System | `default` | `light` | Follows OS | Always Light |

---

## Recommended Library-Level Fix

The `[data-theme]` re-declaration should be added to the `mapping-color-system-v4` package (or `tailwindVars.css`) so that per-container theming works out of the box without requiring manual CSS overrides in each project.

### Option A: Add to `tailwindVars.css`

Add the `[data-theme]` block that re-maps all `--color-*` variables to `tailwindVars.css`:

```css
/* Already exists */
:root {
  --color-background-system-body-base: var(--background-system-body-base);
  /* ... all other variables */
}

/* New — enables per-container theming */
[data-theme] {
  --color-background-system-body-base: var(--background-system-body-base);
  /* ... all the same variables, re-declared */
}
```

### Option B: Add to the plugin (`mapping-color-system-v4/index.cjs`)

Generate the `[data-theme]` block programmatically inside the plugin using `addBase`:

```js
// Inside the plugin function
const colorBridge = {};
// Collect all --color-* to --semantic-* mappings
// Then output them under [data-theme] selector
addBase({
  '[data-theme]': colorBridge
});
```

**Option A is simpler** and does not require changes to the plugin logic.

---

## Important Notes

- This issue only affects **Tailwind CSS v4**. In v3, the `--color-*` bridge layer does not exist, so `[data-theme]` on nested containers works directly with utility classes.
- The `.next` cache must be cleared after making changes to `globals.css` — the dev server may serve stale CSS otherwise (`rm -rf .next`).
- The `[data-theme]` selector in CSS matches any value (`dark`, `light`, `default`, etc.), so the re-declaration works for all themes automatically.
