## API

Import `Empty`, `EmptyProps`, `EmptyImageSize`, and `EmptyInstance` from `@cedar-design/ui-react/empty`, and its stylesheet from `@cedar-design/ui-react/empty/style`.

Cedar `ConfigProvider` can provide `renderEmpty` for an `Empty` instance that specifies no custom `image`, `imageUrl`, `description`, `children`, or `extra`.

### Empty Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `description` | Plain-text description; falls back to the active Cedar locale string when both `children` and `description` are omitted. | `string` | - |
| `showDescription` | Controls visibility of the description area. | `boolean` | `true` |
| `imageUrl` | Image URL rendered in the graphic slot when `image` is not supplied. | `string` | - |
| `alt` | Alternative text for the `imageUrl` image element. | `string` | `""` |
| `imageSize` | Graphic size accepting a named preset (`'xs'`–`'xl'`), numeric pixels, or a CSS length. | `EmptyImageSize` (`ComponentSize \| number \| string`) | `'md'` |
| `showIcon` | Shows or hides the graphic area. | `boolean` | `true` |

### Empty Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Rich description content; takes precedence over `description`. |
| `image` | `ReactNode` | Custom image or icon node; takes precedence over `imageUrl` and the built-in icon. |
| `extra` | `ReactNode` | Recovery action controls (such as refreshing a list or clearing filters); remains available even when the description or icon is hidden. |

### Empty Methods

`ref` (`EmptyInstance`, `HTMLDivElement`) points to the root `div` element.

## Types

```ts
import {
  Empty,
  type EmptyImageSize,
  type EmptyInstance,
  type EmptyProps,
} from '@cedar-design/ui-react'
```

```ts
export type EmptyImageSize = ComponentSize | number | string
export type EmptyInstance = HTMLDivElement
```

## CSS Variables

Descriptions are text and must meet text contrast requirements; decorative icons may be weaker. Custom images/slots may have their own colors and are not forcibly recolored by `icon-color`. Desktop/mobile maintain their own dimensions and spacing while keeping variable responsibilities consistent.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                            | Default / condition                     | Affected styles                |
| ----------------------------------- | --------------------------------------- | ------------------------------ |
| `--c-empty-description-color`       | `var(--c-sys-color-content-tertiary)`   | `color`                        |
| `--c-empty-description-font-size`   | `var(--c-sys-font-size-md)`             | `font-size`                    |
| `--c-empty-description-line-height` | `var(--c-line-height)`                  | `line-height`                  |
| `--c-empty-extra-margin-top`        | `var(--c-spacing-5)`                    | `margin-top`                   |
| `--c-empty-icon-color`              | `var(--c-sys-color-content-decorative)` | `color`                        |
| `--c-empty-image-margin-bottom`     | `var(--c-sys-space-2)`                  | `margin-bottom`                |
| `--c-empty-padding`                 | `var(--c-spacing-5) 0`                  | `padding`                      |
| `--c-empty-size-lg`                 | `var(--c-size-35)`                      | `font-size`, `height`, `width` |
| `--c-empty-size-md`                 | `var(--c-size-25)`                      | `font-size`, `height`, `width` |
| `--c-empty-size-sm`                 | `var(--c-size-20)`                      | `font-size`, `height`, `width` |
| `--c-empty-size-xl`                 | `var(--c-size-45)`                      | `font-size`, `height`, `width` |
| `--c-empty-size-xs`                 | `var(--c-size-15)`                      | `font-size`, `height`, `width` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-empty-description-color: var(--c-sys-color-content-tertiary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
