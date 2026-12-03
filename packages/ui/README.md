# `@spacepress/ui`

Dual-target interactive UI primitives (`Tabs`, `Disclosure`, `Modal`, `CopyButton`, `ThemeToggle`):

- **In Server TSX (`sp/app/`, `sp/components/`)**: compiled directly by SpacePress to PHP SSR HTML + WordPress Interactivity API directives (`0 KB` React).
- **In React 19 `"use client"` islands and Gutenberg `edit()`**: resolves to the React 19 adapter (`@spacepress/ui`) with identical props, class names, and ARIA semantics.
