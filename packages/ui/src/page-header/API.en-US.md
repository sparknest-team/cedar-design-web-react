## API

Import `PageHeader` from `@cedar-design/ui-react/page-header` and its stylesheet from `@cedar-design/ui-react/page-header/style`.

### PageHeader Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `showBack` | Whether to show a native back button. | `boolean` | `false` |
| `backButtonAriaLabel` | Accessible name (`aria-label`) for the back button; falls back to the localized "Back" label when omitted. | `string` | `-` |

### PageHeader Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Main heading content. Pass a heading element of the appropriate level when the page needs a document heading. |
| `subtitle` | `ReactNode` | Subtitle content next to the title. |
| `avatar` | `ReactNode` | Leading avatar or visual element before the title. |
| `extra` | `ReactNode` | Right-side actions in the main header row. |
| `back` | `ReactNode` | Custom icon inside the back button when `showBack` is enabled. |
| `header` | `ReactNode` | Top row above the main heading, such as breadcrumb navigation. |
| `children` | `ReactNode` | Additional body content rendered below the heading. |
| `footer` | `ReactNode` | Footer content and actions rendered at the bottom of the page header. |

### PageHeader Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onBack` | `MouseEventHandler<HTMLButtonElement>` | Called when the back button is activated; receives the activation event and lets the caller decide where to navigate. |

### PageHeader Methods

`ref` (`PageHeaderInstance`) points to the outer page-header wrapper `HTMLDivElement`.

## Types

```ts
import {
  PageHeader,
  type PageHeaderInstance,
  type PageHeaderProps,
  type PageHeaderSlots,
} from '@cedar-design/ui-react'
```

```ts
export type PageHeaderInstance = HTMLDivElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition              | Affected styles       |
| --------------------------------------------- | -------------------------------- | --------------------- |
| `--c-page-header-back-color`                  | `var(--c-sys-color-content-secondary)`          | `color`               |
| `--c-page-header-back-background-color-hover` | `var(--c-sys-color-state-hover)` | `background`          |
| `--c-page-header-back-hover-size`             | `30px`                           | `height`, `width`     |
| `--c-page-header-back-size`                   | `var(--c-sys-font-size-md)`      | `font-size`           |
| `--c-page-header-content-margin-top`          | `var(--c-sys-space-7)`           | `margin-top`          |
| `--c-page-header-font-size`                   | `var(--c-sys-font-size-md)`      | `font-size`           |
| `--c-page-header-footer-margin-top`           | `var(--c-sys-space-7)`           | `margin-top`          |
| `--c-page-header-item-gap`                    | `var(--c-sys-space-5)`           | `margin-inline-start` |
| `--c-page-header-row-gap`                     | `var(--c-sys-space-5)`           | `margin-bottom`       |
| `--c-page-header-subtitle-color`              | `var(--c-sys-color-content-tertiary)`          | `color`               |
| `--c-page-header-title-color`                 | `var(--c-sys-color-content-primary)`          | `color`               |
| `--c-page-header-title-font-size`             | `var(--c-font-size-title-2)`     | `font-size`           |
| `--c-page-header-title-font-weight`           | `600`                            | `font-weight`         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-page-header-back-color: var(--c-sys-color-content-secondary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
