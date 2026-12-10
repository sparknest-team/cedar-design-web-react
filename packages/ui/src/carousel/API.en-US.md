## Carousel API

Import `Carousel`, `CarouselItem`, and their types from `@cedar-design/ui-react/carousel`, and the stylesheet from `@cedar-design/ui-react/carousel/style`.

### Carousel Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `number` | - | Controlled 1-based active slide number. |
| `defaultValue` | `number` | `1` | Initial uncontrolled 1-based slide number. |
| `loop` | `boolean` | `true` | Enables wraparound looping between the first and last slides. |
| `autoPlay` | `boolean \| number \| CarouselAutoPlayConfig` | `false` | Configures automatic slide advancement using a boolean, interval in milliseconds, or `{ interval?: number; hoverToPause?: boolean }`. Autoplay pauses when the document or an enclosing element (including a shadow host) is hidden, and starts a fresh interval when visible again. |
| `draggable` | `boolean` | `false` | Enables mouse drag navigation. |
| `touchable` | `boolean` | `true` | Enables touch swipe navigation. |
| `mousewheel` | `boolean` | `false` | Enables mousewheel navigation. |
| `keyboard` | `boolean` | `false` | Enables arrow-key navigation. |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | Carousel track axis. |
| `height` | `string \| number` | - | Carousel viewport height. |
| `slidesPerView` | `number \| 'auto'` | `1` | Number of visible slides per view, or `'auto'` to measure individual slide sizes. Changing layout props cancels any drag already in progress. |
| `spaceBetween` | `string \| number` | `0` | Spacing between adjacent slides. |
| `centeredSlides` | `boolean` | `false` | Centers the active slide within the viewport. |
| `effect` | `'slide' \| 'fade' \| 'card'` | `'slide'` | Transition effect between slides. |
| `moveSpeed` | `number` | - | Transition duration in milliseconds. |
| `transitionTimingFunction` | `string` | - | CSS easing function used for slide transitions. |
| `showArrow` | `'always' \| 'hover' \| 'never'` | `'always'` | Controls whether navigation arrows show always, on hover, or never. |
| `arrowClass` | `string` | - | Additional class name applied to navigation arrows. |
| `previousButtonAriaLabel` | `string` | - | Accessible name for the previous-slide arrow button. |
| `nextButtonAriaLabel` | `string` | - | Accessible name for the next-slide arrow button. |
| `indicator` | `boolean` | `true` | Shows or hides the page indicators. |
| `indicatorType` | `'dot' \| 'line' \| 'slider'` | `'dot'` | Indicator visual shape. |
| `indicatorPosition` | `'bottom' \| 'top' \| 'left' \| 'right' \| 'outer'` | `'bottom'` | Placement of the indicator bar. |
| `indicatorClass` | `string` | - | Additional class name applied to the indicator container. |
| `indicatorColor` | `string` | - | Custom indicator color. |
| `trigger` | `'click' \| 'hover'` | `'click'` | Interaction that activates an indicator item. |
| `aria-label` | `string` | - | Accessible label for the carousel root region. |

### Carousel Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Slide elements wrapped with `Carousel.Item` (`CarouselItem`). |
| `renderPrev` | `(scope: CarouselSlotScope) => ReactNode` | Custom renderer for the previous control; `scope` provides `next`, `prev`, `to`, `resize`, `slideNumber`, `length`, and `hovering`. |
| `renderNext` | `(scope: CarouselSlotScope) => ReactNode` | Custom renderer for the next control; receives the same `CarouselSlotScope`. |
| `renderIndicator` | `(scope: CarouselSlotScope) => ReactNode` | Custom renderer for the indicators; receives the same `CarouselSlotScope`. |

### Carousel Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: number) => void` | Fires with the next 1-based slide number when navigation occurs. |
| `onChange` | `(slideNumber: number, previousSlideNumber: number, isManual: boolean) => void` | Fires on slide changes, receiving the 1-based next page, previous page, and whether the change was manual. |

### Carousel Instance Methods

Access navigation and layout methods via `ref` (`CarouselInstance`). Numbered navigation uses 1-based slide numbers.

| Method | Signature | Description |
| --- | --- | --- |
| `next` | `(options?: CarouselToOptions) => void` | Advances to the next slide. |
| `prev` | `(options?: CarouselToOptions) => void` | Moves to the previous slide. |
| `to` | `(slideNumber: number, options?: CarouselToOptions) => void` | Jumps to the specified 1-based slide number. |
| `resize` | `() => void` | Re-measures carousel layout after external container size changes. |

### CarouselItem Render Props

Use `Carousel.Item` or `CarouselItem` for each slide alongside standard `div` attributes.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside an individual slide. |

### CarouselItem Ref

`ref` (`CarouselItemInstance`, `HTMLDivElement`) points to the slide's root `div` element.
