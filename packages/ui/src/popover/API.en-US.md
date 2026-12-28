## API

Import `Popover` from `@cedar-design/ui-react/popover` and its stylesheet from `@cedar-design/ui-react/popover/style`. `Popover` uses the same interaction, positioning, and popup options as `Trigger`.

### Popover Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `open` | Controlled visibility state, paired with `onOpenChange`. | `boolean` | `-` |
| `defaultOpen` | Initial uncontrolled visibility state. | `boolean` | `false` |
| `trigger` | Interaction event(s) that open and close the popover. | `PopoverTrigger \| readonly PopoverTrigger[]` | `'click'` |
| `placement` | Placement of the popover relative to the trigger element. | `PopoverPlacement` | `'bottom'` |
| `showArrow` | Whether to show an arrow pointing toward the reference element. | `boolean` | `true` |
| `popupOffset` | Gap in pixels between the trigger element and the popup. | `number` | `10` |
| `unmountOnClose` | Whether to unmount popup content when closed. Content stays mounted after closing by default, preserving draft inputs and React state. | `boolean` | `false` |
| `closeOnClickReference` | Whether clicking the reference element while open closes the popover. | `boolean` | `true` |
| `autoFitTransformOrigin` | Automatically adjusts `transform-origin` based on resolved placement. | `boolean` | `true` |
| `reference` | Attaches the popover to a separate external reference element or selector. | `HTMLElement \| SVGElement \| string` | `-` |
| `popupContainer` | Mount container for the popup; changing `popupContainer` moves a live open popup to the new container. | `string \| HTMLElement \| false` | `-` |
| `hideEmpty` | Suppresses rendering when both `title` and `content` are empty. | `boolean` | `false` |
| `disabled` | Disables trigger interaction. | `boolean` | `false` |

### Popover Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | Heading content; names the popup via `aria-labelledby` when supplied. |
| `content` | `ReactNode` | Main body content of the popover. |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | Default trigger element wrapped by `Popover`. |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | Custom reference renderer; spread `scope.bindReference()` onto the rendered trigger element. |

### Popover Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | Called when visibility requests an update. |
| `onOpen` | `() => void` | Called when the opening transition starts. |
| `onOpened` | `() => void` | Called when the opening transition completes. |
| `onClose` | `() => void` | Called when the closing transition starts. |
| `onClosed` | `() => void` | Called when the closing transition completes. |
| `onResize` | `() => void` | Called when popup or reference resize triggers repositioning. |
| `onClickOutside` | `(event: Event) => void` | Called when a pointer click occurs outside the popup and reference. |

### Popover Methods

Access `PopoverInstance` via `ref` to call the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `open` | `() => void` | Imperatively opens the popover. |
| `close` | `() => void` | Imperatively closes the popover. |
| `resize` | `() => void` | Remeasures and positions the open popup. |
| `focusReference` | `() => void` | Moves focus to the current reference anchor; can be called in the same handler right after `setReference()` to focus the new anchor. |
| `setReference` | `(target?: HTMLElement \| SVGElement \| string) => void` | Updates the reference anchor target; call `getReference()` or `focusReference()` in the same handler to use the new anchor immediately. |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | Returns the active reference element. |
| `isTopLayer` | `(event?: Event) => boolean` | Checks whether this popover is the top layer and owns an optional event. |

## Types

```ts
import {
  Popover,
  type PopoverInstance,
  type PopoverPlacement,
  type PopoverProps,
  type PopoverTrigger,
} from '@cedar-design/ui-react'
```

```ts
export type PopoverTrigger = TriggerEvent
export type PopoverPlacement = TriggerPlacement
```

## CSS Variables

Use Trigger for unstyled positioning. Popover does not provide `defaultStyle`, `popoverClass` or `elevation`; customize appearance through CSS variables, `content-class` or `content-style`.

Maple dark mode retains a 2px radius and platform-specific shadows. Content and arrows share background/border variables, independent of Trigger style-loading order.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                         | Default / condition                     | Affected styles    |
| -------------------------------- | --------------------------------------- | ------------------ |
| `--c-popover-animation-duration` | `var(--c-sys-motion-duration-standard)` | `transition`       |
| `--c-popover-arrow-z-index`      | `1`                                     | `z-index`          |
| `--c-popover-backdrop-filter`    | `var(--c-sys-backdrop-filter-popup)`    | `backdrop-filter`  |
| `--c-popover-background-color`   | `var(--c-sys-color-surface-overlay)`    | `background-color` |
| `--c-popover-border-color`       | `var(--c-sys-popup-border-color)`       | `border`           |
| `--c-popover-border-radius`      | `var(--c-sys-popup-border-radius)`             | `border-radius`    |
| `--c-popover-border-width`       | `var(--c-sys-popup-border-width)`       | `border`           |
| `--c-popover-box-shadow`         | `var(--c-sys-popup-shadow)`             | `box-shadow`       |
| `--c-popover-font-size`          | `var(--c-sys-font-size-md)`             | `font-size`        |
| `--c-popover-line-height`        | `var(--c-line-height)`                  | `line-height`      |
| `--c-popover-padding-horizontal` | `var(--c-sys-space-7)`                  | `padding`          |
| `--c-popover-padding-vertical`   | `var(--c-sys-space-6)`                  | `padding`          |
| `--c-popover-text-color`         | `var(--c-sys-color-content-secondary)`  | `color`            |
| `--c-popover-title-content-gap`  | `var(--c-sys-space-2)`                  | `margin-top`       |
| `--c-popover-title-font-size`    | `var(--c-sys-font-size-lg)`             | `font-size`        |
| `--c-popover-title-font-weight`  | `var(--c-sys-font-weight-medium)`       | `font-weight`      |
| `--c-popover-title-text-color`   | `var(--c-sys-color-content-primary)`    | `color`            |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-popover-background-color: var(--c-sys-color-surface-overlay);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
