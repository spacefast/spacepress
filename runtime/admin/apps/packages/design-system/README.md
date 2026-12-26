# @spacepress-admin/design-system

Use Spacefast's design language for the controls around an edited Space.
Canvas, dashboard widgets and Data screens share this package. The page
inside the editor keeps the styles its author chose.

Use `Button` for commands and `Dialog` for modal tasks. Both use Base UI for
interaction. Give the main action the default variant, secondary actions
`tint`, quiet controls `ghost` and destructive actions `destructive`. Keep
navigation as a real link. Apply `buttonClassName` and `data-variant="tint"`
to a router link that sits beside a command.

Read the Spacefast roles through the shared `--sp-*` properties in
`packages/admin-ui/src/styles/admin-ui.css`. The dashboard supplies its
theme and standalone WordPress gets the same roles with light and dark
defaults. Classic screens can load without the theme, so shared controls
also need standalone fallbacks.

Keep Gutenberg editing, DataViews, and installed plugin controls working.
Give new interactions a shared component here before adding a local style
to a single screen.
