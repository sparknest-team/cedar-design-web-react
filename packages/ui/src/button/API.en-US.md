## Button API

Import `Button`, `ButtonGroup`, and their types from `@cedar-design/ui-react/button`. Import `@cedar-design/ui-react/button/style` for styles.

### Button Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `SemanticStatus` | - | Eight semantic status colors. An omitted status inherits `ButtonGroup` or falls back to `'default'`. |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | - | Visual appearance variant; inherits `ButtonGroup` when omitted and falls back to `'outline'`. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Button size; resolves from `Button`, `ButtonGroup`, then `ConfigProvider` before falling back to `'md'`. |
| `component` | `'button' \| 'a'` | `'button'` | Underlying HTML element; use `component="a"` with `href` for navigation. |
| `htmlType` | `'button' \| 'submit' \| 'reset'` | `'button'` | Native `type` attribute when rendering a `button` element. |
| `href` | `string` | - | Target URL when `component="a"`. Disabled and loading states block activation and remove the effective `href`. |
| `form` | `string` | - | Associates a submit or reset button with an external form by its ID. |
| `formAction` | `string \| ((formData: FormData) => void \| Promise<void>)` | - | Overrides the form submission target; React 19 accepts a function to override the form action for that submitter. |
| `shape` | `"default" \| "rounded" \| "pill" \| "circle"` | - | Outer corner shape; inherits `ButtonGroup` when omitted and falls back to `"default"`. |
| `block` | `boolean` | `false` | Expands the button to fill the available width. |
| `disabled` | `boolean` | - | Blocks activation. An omitted value inherits `ButtonGroup`, and an explicit `false` overrides a disabled group. Native buttons also follow `fieldset` rules, including the first `legend` exception. |
| `loading` | `boolean` | `false` | Displays busy feedback, sets `aria-busy="true"`, and blocks activation. The caller owns the loading state. |
| `loadingMode` | `'default' \| 'fill' \| 'line'` | `'default'` | `'default'` shows an inline indicator, `'fill'` covers the button surface while preserving its accessible label, and `'line'` renders a bottom progress line. |
| `loadingType` | `'circle' \| 'wave' \| 'cube' \| 'rect' \| 'disappear'` | `'circle'` | Spinner animation style. |
| `loadingSize` | `ComponentSize \| number` | - | Indicator size accepting a size key or pixel number; defaults to the button size (unused in `'line'` mode). |
| `loadingColor` | `string` | `'currentColor'` | Indicator color; `'line'` mode uses only this color setting. |
| `stacked` | `boolean` | - | Places the icon above the label; inherits `ButtonGroup` when omitted and defaults to `false`. |
| `color` | `string` | - | Custom appearance base color; can inherit from `ButtonGroup`. |
| `textColor` | `string` | - | Custom text color; can inherit from `ButtonGroup`. |
| `elevation` | `boolean \| number` | `false` | Shadow level for the `'default'` variant; `true` means level `1`, and numbers are rounded and clamped to `0–24`. `ButtonGroup` owns the shadow for grouped buttons. |
| `ripple` | `boolean` | `true` | Enables the action ripple effect. |
| `focusable` | `boolean` | `true` | Keeps the button in sequential `Tab` navigation when `true`; turning it off removes it from the Tab order. |
| `autofocus` | `boolean` | `false` | Component-level initial focus flag. |
| `autoFocus` | `boolean` | - | Native React initial focus attribute. |
| `aria-label` | `string` | - | Native ARIA label forwarded to the root; always name icon-only buttons with an accessible label. |
| `aria-labelledby` | `string` | - | Native ARIA labelledby ID reference forwarded to the root. |
| `aria-busy` | `Booleanish` | - | Native ARIA busy attribute; internal `loading` sets `aria-busy` to `true` automatically. |

### Button Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `icon` | `ReactNode` | Icon node rendered beside (or above when `stacked`) the label. |
| `children` | `ReactNode` | Button label content. `loadingMode="fill"` visually covers the label while keeping it available to assistive technology. |

### Button Event Callbacks

Disabled and loading states block activation and remove the effective `href`.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement \| HTMLAnchorElement>) => void \| Promise<unknown>` | Reports native activation through a React mouse event; manage `loading` via component state. If the callback returns a promise that rejects, the button reports the error through its browser window. A synchronous click on the same button from its capture or bubble callback triggers only one activation, and a submit button submits once. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native keydown handler attached to the rendered `button` or `a` element. |
| `onPointerDown` | `(event: PointerEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native pointerdown handler attached to the rendered `button` or `a` element. |
| `onTouchStart` | `(event: TouchEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native touchstart handler attached to the rendered `button` or `a` element. |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native focus handler attached to the rendered `button` or `a` element. |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement \| HTMLAnchorElement>) => void` | Native blur handler attached to the rendered `button` or `a` element. |

### Button Ref

`ref` (`ButtonInstance`, `HTMLButtonElement | HTMLAnchorElement`) resolves to the native `button` or `a` element.

### ButtonGroup Props

`Button.Group` and `ButtonGroup` expose the same component, using `role="group"` on the root by default. Explicit props on child buttons take precedence over group defaults.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `SemanticStatus` | `'default'` | Default semantic status inherited by child buttons. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Default size inherited by child buttons; inherits `ConfigProvider` when omitted. |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'outline'` | Default visual variant inherited by child buttons. |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | Default outer corner shape inherited by child buttons. |
| `color` | `string` | - | Default base color inherited by child buttons. |
| `textColor` | `string` | - | Default text color inherited by child buttons. |
| `disabled` | `boolean` | `false` | Default disabled state applied to child buttons; an explicit `disabled={false}` on a child overrides it. |
| `stacked` | `boolean` | `false` | Default stacked icon layout applied to child buttons. |
| `vertical` | `boolean` | `false` | Arranges direct child buttons vertically (`true`) or horizontally (`false`). |
| `elevation` | `boolean \| number` | `false` | Supplies a unified shadow for the group when using the enabled `'default'` variant. |
| `aria-label` | `string` | - | Accessible label for a named button group (`role="group"`). |
| `aria-labelledby` | `string` | - | Element ID reference naming the button group (`role="group"`). |

### ButtonGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped child buttons; joined styling applies to adjacent button nodes directly inside the group. |

### ButtonGroup Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Receives runtime clicks bubbling from child buttons along the normal React event path. |

### ButtonGroup Ref

`ref` (`ButtonGroupInstance`) resolves to the native group `HTMLDivElement` augmented with a read-only `buttonGroupProvider` view of its effective settings.
