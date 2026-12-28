## API

Import `Section`, `SectionProps`, and `SectionInstance` from `@cedar-design/ui-react/section` and its stylesheet from `@cedar-design/ui-react/section/style`.

### Section Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `id` | Identifier for the root element. Generated automatically when omitted and used to connect the heading (`aria-labelledby`) and description (`aria-describedby`) to the section's accessible name and description. | `string` | - |
| `headingLevel` | Heading level from `1` to `6`, rendering `h1` through `h6`. | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `4` |
| `size` | Section size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Visual variant of the section. | `'heading-line' \| 'plain' \| 'tonal' \| 'outline'` | `'heading-line'` |
| `status` | Semantic status of the section. | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | - |
| `showMarker` | Whether to display a visual marker. | `boolean` | `false` |
| `markerPlacement` | Marker placement, either beside the title (`'title'`) or along the section (`'section'`). | `'title' \| 'section'` | `'title'` |
| `flush` | Removes body padding while preserving header insets so full-bleed lists, tables, or custom rows span edge-to-edge. | `boolean` | `false` |

Inside an inline `Form`, the section body keeps the inline field layout.

### Section Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading content. Connected to the root element via `aria-labelledby` as its accessible name when present. |
| `description` | `ReactNode` | Description content. Connected to the root element via `aria-describedby` as its accessible description when present. |
| `extra` | `ReactNode` | Optional actions or supplementary content in the heading area. |
| `children` | `ReactNode` | Body content of the section. |

### Section Methods

`ref` (`SectionInstance`) points to the native `<section>` (`HTMLElement`) root element.

## Types

```ts
import {
  Section,
  type SectionHeadingLevel,
  type SectionInstance,
  type SectionMarkerPlacement,
  type SectionProps,
  type SectionSize,
  type SectionSlots,
  type SectionStatus,
  type SectionVariant,
} from '@cedar-design/ui-react'
```

```ts
export type SectionSize = ComponentSize
export type SectionMarkerPlacement = "title" | "section"
export type SectionVariant = "heading-line" | "plain" | "tonal" | "outline"
export type SectionHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type SectionInstance = HTMLElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                | Default / condition                                                                                | Affected styles                                                   |
| --------------------------------------- | -------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| `--c-section-accent-color`              | `var(--c-sys-color-action-primary)`                                                                | `background`, `background-color`, `border`, `border-inline-start` |
| `--c-section-after-gap`                 | `24px`                                                                                             | `margin-block`, `padding-block-start`                             |
| `--c-section-before-gap`                | `32px`                                                                                             | `padding-block-start`                                             |
| `--c-section-card-background-color`     | `var(--c-sys-color-surface-default)`                                                               | `background-color`                                                |
| `--c-section-card-box-shadow`           | `var(--c-sys-surface-card-shadow)`                                                                 | `box-shadow`                                                      |
| `--c-section-card-padding`              | `16px`                                                                                             | `padding`                                                         |
| `--c-section-card-border-radius`        | `var(--c-sys-surface-card-border-radius)`                                                                 | `border-radius`                                                   |
| `--c-section-content-size`              | `14px`                                                                                             | `font-size`                                                       |
| `--c-section-description-color`         | `var(--c-sys-color-content-secondary)`                                                             | `color`                                                           |
| `--c-section-description-gap`           | `4px`                                                                                              | `margin-block-start`                                              |
| `--c-section-description-line-height`   | `20px`                                                                                             | `line-height`                                                     |
| `--c-section-description-size`          | `13px`                                                                                             | `font-size`                                                       |
| `--c-section-divider-color`             | `var(--c-sys-color-border-default)`                                                                | `border-block-start`                                              |
| `--c-section-divider-width`             | `var(--c-sys-surface-card-border-width)`                                                           | `border`, `border-block-start`, `border-radius`                   |
| `--c-section-header-gap`                | `16px`                                                                                             | `margin-block-start`                                              |
| `--c-section-heading-gap`               | `16px`                                                                                             | `margin-inline-start`                                             |
| `--c-section-heading-size-step`         | `1px`                                                                                              | `font-size`, `line-height`                                        |
| `--c-section-marker-gap`                | `12px`                                                                                             | `padding-inline-end`, `padding-inline-start`, `row-gap`           |
| `--c-section-marker-height`             | `calc(100% - 1lh + 1em)`                                                                           | `height`                                                          |
| `--c-section-marker-border-radius`      | `2px`                                                                                              | `border-radius`                                                   |
| `--c-section-marker-width`              | `3px`                                                                                              | `border-inline-start`, `padding-inline-start`, `width`            |
| `--c-section-outline-color`             | `var(--c-sys-color-border-default)`                                                                | `border`                                                          |
| `--c-section-size-lg-card-padding`      | `20px`                                                                                             | `padding`                                                         |
| `--c-section-size-lg-header-gap`        | `20px`                                                                                             | `margin-block-start`                                              |
| `--c-section-size-lg-marker-height`     | `calc(100% - 1lh + 1em)`                                                                           | `height`                                                          |
| `--c-section-size-lg-title-line-height` | `28px`                                                                                             | `line-height`                                                     |
| `--c-section-size-lg-title-size`        | `16px`                                                                                             | `font-size`                                                       |
| `--c-section-size-sm-card-padding`      | `12px`                                                                                             | `padding`                                                         |
| `--c-section-size-sm-header-gap`        | `12px`                                                                                             | `margin-block-start`                                              |
| `--c-section-size-sm-marker-height`     | `calc(100% - 1lh + 1em)`                                                                           | `height`                                                          |
| `--c-section-size-sm-title-line-height` | `20px`                                                                                             | `line-height`                                                     |
| `--c-section-size-sm-title-size`        | `16px`                                                                                             | `font-size`                                                       |
| `--c-section-size-xl-card-padding`      | `24px`                                                                                             | `padding`                                                         |
| `--c-section-size-xl-header-gap`        | `24px`                                                                                             | `margin-block-start`                                              |
| `--c-section-size-xl-marker-height`     | `calc(100% - 1lh + 1em)`                                                                           | `height`                                                          |
| `--c-section-size-xl-title-line-height` | `32px`                                                                                             | `line-height`                                                     |
| `--c-section-size-xl-title-size`        | `16px`                                                                                             | `font-size`                                                       |
| `--c-section-size-xs-card-padding`      | `8px`                                                                                              | `padding`                                                         |
| `--c-section-size-xs-header-gap`        | `8px`                                                                                              | `margin-block-start`                                              |
| `--c-section-size-xs-marker-height`     | `calc(100% - 1lh + 1em)`                                                                           | `height`                                                          |
| `--c-section-size-xs-title-line-height` | `18px`                                                                                             | `line-height`                                                     |
| `--c-section-size-xs-title-size`        | `16px`                                                                                             | `font-size`                                                       |
| `--c-section-title-color`               | `var(--c-sys-color-content-primary)`                                                               | `color`                                                           |
| `--c-section-title-line-height`         | `24px`                                                                                             | `line-height`                                                     |
| `--c-section-title-size`                | `16px`                                                                                             | `font-size`                                                       |
| `--c-section-title-weight`              | `600`                                                                                              | `font-weight`                                                     |
| `--c-section-tonal-background-color`    | `color-mix(in srgb, var(--c-sys-color-surface-muted) 60%, var(--c-section-card-background-color))` | `background-color`                                                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-section-accent-color: var(--c-sys-color-action-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
