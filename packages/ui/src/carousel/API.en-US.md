## API

Import `Carousel`, `CarouselItem`, and their types from `@cedar-design/ui-react/carousel`, and the stylesheet from `@cedar-design/ui-react/carousel/style`.

### Carousel Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled 1-based active slide number. | `number` | - |
| `defaultValue` | Initial uncontrolled 1-based slide number. | `number` | `1` |
| `loop` | Enables wraparound looping between the first and last slides. | `boolean` | `true` |
| `autoPlay` | Configures automatic slide advancement using a boolean, interval in milliseconds, or `{ interval?: number; hoverToPause?: boolean }`. Autoplay pauses when the document or an enclosing element (including a shadow host) is hidden, and starts a fresh interval when visible again. | `boolean \| number \| CarouselAutoPlayConfig` | `false` |
| `draggable` | Enables mouse drag navigation. | `boolean` | `false` |
| `touchable` | Enables touch swipe navigation. | `boolean` | `true` |
| `mousewheel` | Enables mousewheel navigation. | `boolean` | `false` |
| `keyboard` | Enables arrow-key navigation. | `boolean` | `false` |
| `orientation` | Carousel track axis. | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `height` | Carousel viewport height. | `string \| number` | - |
| `slidesPerView` | Number of visible slides per view, or `'auto'` to measure individual slide sizes. Changing layout props cancels any drag already in progress. | `number \| 'auto'` | `1` |
| `spaceBetween` | Spacing between adjacent slides. | `string \| number` | `0` |
| `centeredSlides` | Centers the active slide within the viewport. | `boolean` | `false` |
| `effect` | Transition effect between slides. | `'slide' \| 'fade' \| 'card'` | `'slide'` |
| `moveSpeed` | Transition duration in milliseconds. | `number` | - |
| `transitionTimingFunction` | CSS easing function used for slide transitions. | `string` | - |
| `showArrow` | Controls whether navigation arrows show always, on hover, or never. | `'always' \| 'hover' \| 'never'` | `'always'` |
| `arrowClass` | Additional class name applied to navigation arrows. | `string` | - |
| `previousButtonAriaLabel` | Accessible name for the previous-slide arrow button. | `string` | - |
| `nextButtonAriaLabel` | Accessible name for the next-slide arrow button. | `string` | - |
| `indicator` | Shows or hides the page indicators. | `boolean` | `true` |
| `indicatorType` | Indicator visual shape. | `'dot' \| 'line' \| 'slider'` | `'dot'` |
| `indicatorPosition` | Placement of the indicator bar. | `'bottom' \| 'top' \| 'left' \| 'right' \| 'outer'` | `'bottom'` |
| `indicatorClass` | Additional class name applied to the indicator container. | `string` | - |
| `indicatorColor` | Custom indicator color. | `string` | - |
| `trigger` | Interaction that activates an indicator item. | `'click' \| 'hover'` | `'click'` |
| `aria-label` | Accessible label for the carousel root region. | `string` | - |

### Carousel Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Slide elements wrapped with `Carousel.Item` (`CarouselItem`). |
| `renderPrev` | `(scope: CarouselSlotProps) => ReactNode` | Custom renderer for the previous control; `scope` provides `next`, `prev`, `to`, `resize`, `slideNumber`, `length`, and `hovering`. |
| `renderNext` | `(scope: CarouselSlotProps) => ReactNode` | Custom renderer for the next control; receives the same `CarouselSlotProps`. |
| `renderIndicator` | `(scope: CarouselSlotProps) => ReactNode` | Custom renderer for the indicators; receives the same `CarouselSlotProps`. |

### Carousel Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | Fires with the next 1-based slide number when navigation occurs. |
| `onChange` | `(slideNumber: number, previousSlideNumber: number, isManual: boolean) => void` | Fires on slide changes, receiving the 1-based next page, previous page, and whether the change was manual. |

### Carousel Methods

Access navigation and layout methods via `ref` (`CarouselInstance`). Numbered navigation uses 1-based slide numbers.

| Method | Signature | Description |
| --- | --- | --- |
| `next` | `(options?: CarouselToOptions) => void` | Advances to the next slide. |
| `prev` | `(options?: CarouselToOptions) => void` | Moves to the previous slide. |
| `to` | `(slideNumber: number, options?: CarouselToOptions) => void` | Jumps to the specified 1-based slide number. |
| `resize` | `() => void` | Re-measures carousel layout after external container size changes. |

### CarouselItem Slots

Use `Carousel.Item` or `CarouselItem` for each slide alongside standard `div` attributes.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside an individual slide. |

### CarouselItem Methods

`ref` (`CarouselItemInstance`, `HTMLDivElement`) points to the slide's root `div` element.

## Types

```ts
import {
  Carousel,
  CarouselItem,
  type CarouselArrowType,
  type CarouselAutoPlayConfig,
  type CarouselChangeData,
  type CarouselEffect,
  type CarouselEmits,
  type CarouselExpose,
  type CarouselIndicatorPosition,
  type CarouselIndicatorType,
  type CarouselInstance,
  type CarouselItemInstance,
  type CarouselItemProps,
  type CarouselItemSlots,
  type CarouselOrientation,
  type CarouselProps,
  type CarouselSlotProps,
  type CarouselSlots,
  type CarouselToOptions,
  type CarouselTriggerEvent,
} from '@cedar-design/ui-react'
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                     | Default / condition                     | Affected styles                  |
| -------------------------------------------- | --------------------------------------- | -------------------------------- |
| `--c-carousel-arrow-background-color`        | `rgb(0 0 0 / 35%)`                      | `background`                     |
| `--c-carousel-arrow-background-color-hover`  | `rgb(0 0 0 / 55%)`                      | `background`                     |
| `--c-carousel-arrow-color`                   | `var(--c-sys-color-content-on-dark)`    | `color`                          |
| `--c-carousel-arrow-disabled-opacity`        | `0.4`                                   | `opacity`                        |
| `--c-carousel-arrow-font-size`               | `var(--c-sys-font-size-xl)`             | `font-size`                      |
| `--c-carousel-arrow-margin`                  | `var(--c-sys-space-4)`                  | `bottom`, `left`, `right`, `top` |
| `--c-carousel-arrow-size`                    | `var(--c-sys-control-height-md)`        | `height`, `width`                |
| `--c-carousel-card-duration`                 | `var(--c-sys-motion-duration-standard)` | `transition`                     |
| `--c-carousel-card-opacity`                  | `0.6`                                   | `opacity`                        |
| `--c-carousel-card-scale`                    | `0.85`                                  | `transform`                      |
| `--c-carousel-fade-duration`                 | `var(--c-sys-motion-duration-standard)` | `transition`                     |
| `--c-carousel-color-focus`                   | `var(--c-sys-color-action-primary)`     | Component styling                |
| `--c-carousel-focus-offset`                  | `2px`                                   | Component styling                |
| `--c-carousel-focus-width`                   | `2px`                                   | Component styling                |
| `--c-carousel-indicator-color-active`        | `var(--c-sys-color-content-on-dark)`    | `background`                     |
| `--c-carousel-indicator-color-default`       | `rgb(255 255 255 / 35%)`                | `background`                     |
| `--c-carousel-indicator-dot-size`            | `8px`                                   | `height`, `width`                |
| `--c-carousel-indicator-gap`                 | `var(--c-sys-space-3)`                  | `gap`                            |
| `--c-carousel-indicator-line-border-radius`  | `var(--c-sys-radius-sm)`                | `border-radius`                  |
| `--c-carousel-indicator-line-height`         | `3px`                                   | `height`                         |
| `--c-carousel-indicator-line-width`          | `20px`                                  | `width`                          |
| `--c-carousel-indicator-outer-margin-bottom` | `var(--c-sys-space-8)`                  | `padding-bottom`                 |
| `--c-carousel-indicator-position`            | `var(--c-sys-space-4)`                  | `bottom`, `left`, `right`, `top` |
| `--c-carousel-navigation-z-index`            | `10`                                    | `z-index`                        |
| `--c-carousel-transition-duration`           | `var(--c-sys-motion-duration-standard)` | `transition`                     |
| `--c-carousel-transition-timing-function`    | `ease`                                  | `transition`                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-carousel-arrow-background-color: rgb(0 0 0 / 35%);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
