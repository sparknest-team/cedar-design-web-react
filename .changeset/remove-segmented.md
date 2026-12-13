---
'@cedar-design/ui-react': minor
'@cedar-design/resolver-react': minor
---

**Breaking Change:** Remove the `Segmented` (`CSegmented`) component, its subpath exports (`@cedar-design/ui-react/segmented`, `@cedar-design/ui-react/segmented/style`), styles, and auto-import resolver entries.

Single-choice segmented controls are now unified under `RadioGroup` (`variant="enclosed"` / `variant="capsule"`), and both `RadioGroup` and `CheckboxGroup` now support the `block` prop to stretch to full parent width with equal-width items in horizontal segmented layouts.

### Migration Guide

- Replace `<Segmented value={val} options={options} onChange={onChange} />` with `<RadioGroup variant="enclosed" value={val} options={options} onChange={onChange} />` (or `variant="capsule"` for pill-shaped segments).
- Keep `block` directly on `<RadioGroup variant="enclosed" block ... />` (also supported on `CheckboxGroup`).
- Replace `renderLabel={({ data }) => ...}` directly with `RadioGroup`'s `renderLabel={({ data, checked }) => ...}`.
- Replace subpath imports `@cedar-design/ui-react/segmented` and `@cedar-design/ui-react/segmented/style` with `@cedar-design/ui-react/radio` and `@cedar-design/ui-react/radio/style`.
