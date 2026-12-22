## API

Import `Icon`, `IconProvider`, `IconProps`, and `IconInstance` from `@cedar-design/ui-react/icon`, and import `@cedar-design/ui-react/icon/style` alongside the component. `Icon` renders a native `span` and forwards standard HTML attributes.

### Icon Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `name` | Kebab-case icon name resolved against the nearest `IconProvider`. Supplied `children` take precedence, and an unregistered name renders an empty `span`. | `string` | - |
| `size` | Icon size; numbers and numeric strings are treated as pixels (`px`), while CSS lengths supply other units. | `number \| string` | - |
| `color` | Icon color; SVGs using `currentColor` inherit this color. | `string` | - |
| `rotate` | Static rotation angle in degrees (`deg`). | `number` | - |
| `spin` | Enables continuous rotation; the built-in spin animation respects `prefers-reduced-motion: reduce`. | `boolean` | `false` |
| `transition` | Transition duration in milliseconds for named glyph changes (number or numeric string). | `number \| string` | `0` |
| `animationClass` | Replaces the default transition class (`'c-icon--shrinking'`) applied during named glyph switches. | `string` | - |
| `role` | Native ARIA role; name standalone informative artwork with `role="img"` and an accessible label. | `AriaRole` | - |
| `aria-label` | Accessible label for standalone informative icons. | `string` | - |
| `aria-labelledby` | Element ID reference naming standalone informative icons. | `string` | - |
| `aria-hidden` | Hide decorative glyphs inside buttons with `aria-hidden="true"` and provide the action name on the button itself. | `Booleanish` | - |

### Icon Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Custom React glyph content (such as an imported SVG component); takes precedence over `name`. |

### Icon Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLSpanElement>) => void` | Receives clicks on the rendered `span` and its DOM descendants; a control portalled elsewhere retains its own click behavior. |

### Icon Methods

`ref` (`IconInstance`, `HTMLSpanElement`) points to the root `span` element.

### IconProvider Props

`IconProvider` scopes an icon component registry to its React descendants.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `icons` | Component map scoped to descendants; for example, `IconCheckCircle` (or the library alias `CIconCheckCircle`) resolves `name="check-circle"`. | `Readonly<Record<string, ComponentType>>` (required) | - |

### IconProvider Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | React subtree that resolves named icons from `icons`. |

## Types

```ts
import {
  Icon,
  IconProvider,
  type IconInstance,
  type IconProps,
} from '@cedar-design/ui-react'
```

```ts
export type IconInstance = HTMLSpanElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                 | Default / condition | Affected styles |
| ------------------------ | ------------------- | --------------- |
| `--c-icon-size`          | `inherit`           | `font-size`     |
| `--c-icon-spin-duration` | `1s`                | `animation`     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-icon-size: inherit;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows prefers-reduced-motion: reduce: content and state feedback remain, while decorative spinning, shimmer and ripples stop. Icon name changes display the latest value immediately and cancel unfinished phases, keeping CSS and JS durations aligned. Callers must adapt custom animation classes. Ripple duration/cleanup follows Ripple documentation; its historical 250ms rule is not an Icon duration limit.
