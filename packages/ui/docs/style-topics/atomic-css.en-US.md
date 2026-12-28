## Import styles and compose utilities

Import `@cedar-design/ui-react/style` for the library's theme variables and semantic utilities. Use `c-surface-raised` for a card surface, `c-content-primary` for primary text, `c-content-secondary` for supporting copy and `c-elevation--2` for a shadow.

Use application CSS for layout, sizing and responsive breakpoints. The example uses CSS Grid to arrange cards by available width and reads its gap from `--c-sys-space-4`. In an UnoCSS or Tailwind project, configure your application utilities to use that same custom property and keep the library stylesheet imported.
