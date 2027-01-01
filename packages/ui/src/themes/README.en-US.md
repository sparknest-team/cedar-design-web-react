# Built-in themes

```tsx
import { useState } from "react";
import { Themes } from "@cedar-design/ui-react/themes";

type Brand = "default" | "firefly";

export default function BrandPreview() {
  const [brand, setBrand] = useState<Brand>("default");
  const [dark, setDark] = useState(false);
  return (
    <CThemeProvider theme={Themes[brand][dark ? "dark" : "light"]}>
      <CSpace align="center" size={12}>
        <CRadioGroup
          aria-label="Brand preset"
          variant="enclosed"
          size="sm"
          value={brand}
          options={[
            { label: "Default", value: "default" },
            { label: "Firefly", value: "firefly" },
          ]}
          onChange={next => setBrand(next === "firefly" ? "firefly" : "default")}
        />
        <CCheckbox checked={dark} onChange={checked => setDark(checked === true)}>
          Dark mode
        </CCheckbox>
        <CButton status="primary">Preview</CButton>
      </CSpace>
    </CThemeProvider>
  );
}
```

## CSS Variable Layers and Shared Archetypes

When customizing `styleVars` on `CThemeProvider`, tokens follow four explicit layers:

| Layer | Examples | When to use & override boundary |
| --- | --- | --- |
| Foundation ramps | `--c-primary-1` … `--c-primary-10` | Underlying brand palettes and neutral scales |
| System roles & shared archetypes | `--c-sys-color-accent`, `--c-sys-popup-border-radius`, `--c-sys-option-border-radius`, `--c-sys-control-border-radius` | **Single-line cross-component customization**: updates public popups, dropdown options, and shared internal sub-panels (selected-option popups, field presentation overlays) together without repeating per-component overrides |
| Public Component tokens | `--c-button-border-radius`, `--c-dialog-background-color`, `--c-field-border-radius` | Scoped overrides targeting a single component or form field shell |
| Internal implementation tokens | `--c-internal-*` (and camelCase `cInternal*`) | **Never override**: reserved for internal state registers, parent–child layout math, and JS runtime measurements; rejected at compile time by `StyleVars` (`never`) |

### Shared Archetype Catalog (`--c-sys-*`)

| Variable | Default mapping | Linked surfaces |
| --- | --- | --- |
| `--c-sys-color-accent` | `var(--c-sys-color-action-primary)` | Checkbox/radio, slider, focus ring, and date selection active accent |
| `--c-sys-control-border-radius` / `control-border-width` | `var(--c-sys-radius-md)` / `var(--c-sys-border-width)` | Base corner radius and border thickness for form controls, triggers, and selection tags |
| `--c-sys-popup-border-radius` / `popup-border-color` / `popup-border-width` / `popup-shadow` | `radius-md` / `color-border-subtle` / `border-width` / `shadow-md` | Unified radius, border, and shadow across dropdown popups, Popover, selected-option overlays, and field presentation panels |
| `--c-sys-option-border-radius` / `option-background-hover` / `option-background-selected` | `radius-sm` / `color-state-hover` / `color-state-selected` | Corner radius and hover/selected backgrounds for menu options, selected-option rows, and date cells |
| `--c-sys-surface-card-border-radius` / `surface-card-border-color` / `surface-card-border-width` / `surface-card-shadow` | `radius-md` / `color-border-default` / `border-width` / `none` | Shared card container radius, border, and shadow |
