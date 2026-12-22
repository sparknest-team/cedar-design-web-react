## API

Import `Skeleton`, `SkeletonLine` (also available as `Skeleton.Line`), and `SkeletonShape` (also available as `Skeleton.Shape`) from `@cedar-design/ui-react/skeleton` and its stylesheet from `@cedar-design/ui-react/skeleton/style`.

### Skeleton Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `loading` | Whether to display the skeleton placeholder (`aria-busy="true"`). Renders `children` when `false`. | `boolean` | `true` |
| `animation` | Whether to enable the shimmer animation. | `boolean` | `true` |
| `avatar` | Whether to show an avatar placeholder. | `boolean` | `false` |
| `avatarSize` | Avatar width and height, accepting a pixel number, numeric string, or CSS length. | `number \| string` | - |
| `card` | Whether to show a card area placeholder. | `boolean` | `false` |
| `cardHeight` | Card placeholder height, accepting a pixel number, numeric string, or CSS length. | `number \| string` | - |
| `title` | Whether to show a title placeholder line. | `boolean` | `false` |
| `titleWidth` | Title placeholder width, accepting a pixel number, numeric string, or CSS length. | `number \| string` | - |
| `rows` | Number of text placeholder rows. | `number \| string` | `3` |
| `rowsWidth` | Widths for each text placeholder row, accepting pixel numbers, numeric strings, or CSS lengths. | `(number \| string)[]` | `[]` |
| `fullscreen` | Whether to render a full-viewport placeholder while loading. | `boolean` | `false` |
| `fullscreenZIndex` | `z-index` layer of the fullscreen viewport placeholder. | `number \| string` | `100` |

### Skeleton Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `template` | `ReactNode` | Custom placeholder content that replaces the default card, avatar, title, and row placeholders when not in fullscreen mode. |
| `children` | `ReactNode` | Ready content rendered when `loading` is `false`. |

### Skeleton Methods

`ref` (`SkeletonInstance`) points to the native root `HTMLDivElement` element.

### SkeletonLine Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `rows` | Number of text placeholder lines. | `number` | `1` |
| `widths` | Widths for each line, accepting pixel numbers, numeric strings, or CSS lengths. | `(number \| string)[]` | `[]` |
| `lineHeight` | Height of each placeholder line in pixels. | `number` | `20` |
| `lineSpacing` | Vertical spacing between adjacent placeholder lines in pixels. | `number` | `15` |

### SkeletonLine Methods

`ref` (`SkeletonLineInstance`) points to the native `HTMLUListElement` (`<ul>`) element.

### SkeletonShape Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `shape` | Placeholder shape, either square or circle. | `'square' \| 'circle'` | `'square'` |
| `size` | Placeholder size. | `'sm' \| 'md' \| 'lg'` | `'md'` |

### SkeletonShape Methods

`ref` (`SkeletonShapeInstance`) points to the native `HTMLDivElement` element.

## Types

```ts
import {
  Skeleton,
  SkeletonLine,
  SkeletonShape,
  type SkeletonInstance,
  type SkeletonLineInstance,
  type SkeletonLineProps,
  type SkeletonProps,
  type SkeletonShapeInstance,
  type SkeletonShapeProps,
  type SkeletonShapeSize,
  type SkeletonShapeType,
  type SkeletonSize,
} from '@cedar-design/ui-react'
```

```ts
export type SkeletonSize = number | string
export type SkeletonShapeSize = "sm" | "md" | "lg"
export type SkeletonShapeType = "square" | "circle"
export type SkeletonInstance = HTMLDivElement
export type SkeletonShapeInstance = HTMLDivElement
export type SkeletonLineInstance = HTMLUListElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                  | Default / condition                                                                    | Affected styles     |
| ----------------------------------------- | -------------------------------------------------------------------------------------- | ------------------- |
| `--c-skeleton-animation-background-color` | `linear-gradient(90deg, transparent, var(--c-sys-color-surface-default), transparent)` | `background`        |
| `--c-skeleton-animation-duration`         | `1s`                                                                                   | `animation`         |
| `--c-skeleton-avatar-background-color`    | `var(--c-sys-color-state-hover)`                                                       | `background-color`  |
| `--c-skeleton-avatar-border-radius`       | `50%`                                                                                  | `border-radius`     |
| `--c-skeleton-avatar-margin-right`        | `var(--c-sys-space-6)`                                                                 | `margin-inline-end` |
| `--c-skeleton-avatar-size`                | `34px`                                                                                 | `height`, `width`   |
| `--c-skeleton-card-background-color`      | `var(--c-sys-color-state-hover)`                                                       | `background-color`  |
| `--c-skeleton-card-border-radius`         | `var(--c-sys-radius-md)`                                                               | `border-radius`     |
| `--c-skeleton-card-height`                | `160px`                                                                                | `height`            |
| `--c-skeleton-card-margin-bottom`         | `var(--c-sys-space-6)`                                                                 | `margin-bottom`     |
| `--c-skeleton-content-padding`            | `var(--c-sys-space-6)`                                                                 | `padding`           |
| `--c-skeleton-row-border-radius`          | `10px`                                                                                 | `border-radius`     |
| `--c-skeleton-row-height`                 | `12px`                                                                                 | `height`            |
| `--c-skeleton-row-margin-top`             | `10px`                                                                                 | `margin-top`        |
| `--c-skeleton-shape-border-radius`        | `var(--c-sys-radius-md)`                                                               | `border-radius`     |
| `--c-skeleton-shape-size-lg`              | `60px`                                                                                 | `height`, `width`   |
| `--c-skeleton-shape-size-md`              | `48px`                                                                                 | `height`, `width`   |
| `--c-skeleton-shape-size-sm`              | `36px`                                                                                 | `height`, `width`   |
| `--c-skeleton-title-background-color`     | `var(--c-sys-color-state-hover)`                                                       | `background-color`  |
| `--c-skeleton-title-border-radius`        | `10px`                                                                                 | `border-radius`     |
| `--c-skeleton-title-width`                | `50%`                                                                                  | `width`             |
| `--c-skeleton-transition-duration`        | `var(--c-sys-motion-duration-slow)`                                                    | `transition`        |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-skeleton-animation-background-color: linear-gradient(
    90deg,
    transparent,
    var(--c-sys-color-surface-default),
    transparent
  );
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
