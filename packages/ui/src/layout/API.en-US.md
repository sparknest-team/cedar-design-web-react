## API

Import `Layout`, `LayoutHeader`, `LayoutContent`, `LayoutFooter`, `LayoutSider`, and their public types from `@cedar-design/ui-react` (or `@cedar-design/ui-react/layout`), and load on-demand styles from `@cedar-design/ui-react/layout/style`. Compound members `Layout.Header`, `Layout.Content`, `Layout.Footer`, and `Layout.Sider` are also supported.

### Layout Props

`Layout` groups page regions inside a native `<section>` element, and mounted descendant `LayoutSider` instances automatically register horizontal sidebar layout with the nearest enclosing `Layout`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `scrollable` | Native scrolling on the layout container with keyboard scroll focus (`tabIndex={0}` unless an explicit `tabIndex` is passed); constrain its height | `boolean` | `false` |
| `hasSider` | Force horizontal sidebar flex layout; useful for SSR HTML before hydration, while mounted `LayoutSider` descendants also register automatically | `boolean` | `false` |

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `LayoutContent` | `scrollable` | `boolean` | `false` | Native scrolling container with keyboard scroll focus |
| `LayoutHeader` / `LayoutFooter` / `LayoutSider` | `bordered` | `boolean` | `false` | Show the separator border adjacent to the content |
| `LayoutSider` | `placement` | `'left' \| 'right'` | `'left'` | Physical sidebar placement; adjusts default arrow direction automatically while `reverseArrow` remains composable |
| `LayoutSider` | `collapseMode` | `'width' \| 'transform'` | `'width'` | Resize available container width or translate/clip expanded content while collapsing |

`Layout`, `LayoutContent`, and `LayoutSider` accept native `onScroll` listeners and expose `scrollTo(options: ScrollToOptions)` / `scrollTo(x: number, y: number)` on their `ref`; `LayoutSider` scrolls its internal content node. `width` accepts numeric pixel values or CSS length strings; combining percentage widths with `transform` mode is discouraged—prefer definite lengths such as `px` or `rem`.

The built-in collapse control is a native `<button type="button">` supporting `Tab`, `Enter`, and `Space`. When `collapsedWidth={0}`, the collapsed viewport is marked `inert` while keeping the expansion trigger accessible at the sidebar edge. A custom `trigger` render function should return display content without nested `<button>` elements.

### LayoutHeader Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `bordered` | Show the bottom separator border adjacent to content | `boolean` | `false` |

### LayoutContent Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `scrollable` | Native scrolling on the content region with keyboard scroll focus (explicit `tabIndex` takes precedence); constrain its height | `boolean` | `false` |

### LayoutFooter Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `bordered` | Show the top separator border adjacent to content | `boolean` | `false` |

### LayoutSider Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `bordered` | Show the separator border adjacent to content | `boolean` | `false` |
| `placement` | Physical sidebar placement; RTL reading direction does not swap `left` / `right` | `'left' \| 'right'` | `'left'` |
| `collapseMode` | `'width'` changes available width; `'transform'` retains expanded content width and translates/clips it | `'width' \| 'transform'` | `'width'` |
| `collapsed` | Controlled collapsed state when provided; waits for parent state updates | `boolean` | `undefined` |
| `defaultCollapsed` | Initial uncontrolled collapsed state | `boolean` | `false` |
| `collapsible` | Show the default collapse trigger button; does not block controlled or responsive collapse | `boolean` | `false` |
| `width` | Expanded base width; finite non-negative pixel number or non-empty CSS width string | `number \| string` | `200` |
| `collapsedWidth` | Collapsed pixel width; finite non-negative number, marking content `inert` and keeping recovery access at `0` | `number` | `48` |
| `reverseArrow` | Reverse the default trigger arrow; `placement="right"` also reverses it automatically | `boolean` | `false` |
| `breakpoint` | Request collapse on narrow viewports after mounting; re-evaluates immediately when changed | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | `undefined` |
| `resizeDirections` | Replace the default container with `ResizeBox`; physical edge array, with handles removed while collapsed | `ResizeBoxDirection[]`<br>`ResizeBoxDirection: 'left' \| 'right' \| 'bottom' \| 'top'` | `undefined` |
| `hideTrigger` | Hide the built-in trigger when `collapsible` is enabled so the caller supplies recovery access | `boolean` | `false` |

### LayoutSider Events

| Component | Event | Parameters and meaning |
| --- | --- | --- |
| `Layout` / `LayoutContent` / `LayoutSider` | `onScroll` | `UIEventHandler<HTMLElement>`; native scroll notification (`LayoutSider` attaches it to the inner scrollable content node) |
| `LayoutSider` | `onCollapsedChange` | `(collapsed: boolean) => void`; collapsed-state update request |
| `LayoutSider` | `onCollapse` | `(collapsed: boolean, reason: 'clickTrigger' \| 'responsive') => void`; collapse transition request with trigger source |
| `LayoutSider` | `onBreakpoint` | `(collapsed: boolean) => void`; reports whether the viewport matches the narrow-screen collapse side on initial subscription, breakpoint changes, and threshold crossings, independently of controlled `collapsed` |

### LayoutSider Slots

| Component | Prop | Parameters and meaning |
| --- | --- | --- |
| `Layout` / `LayoutHeader` / `LayoutContent` / `LayoutFooter` / `LayoutSider` | `children` | `ReactNode`; region layout content |
| `LayoutSider` | `trigger` | `(collapsed: boolean) => ReactNode`; custom collapse trigger content rendered inside a native `<button>`, so do not nest another button |

### LayoutSider Methods

`Layout`, `LayoutContent`, and `LayoutSider` expose imperative scroll methods via `ref` (`LayoutInstance`, `LayoutContentInstance`, and `LayoutSiderInstance`), while `LayoutHeader` (`<header>`) and `LayoutFooter` (`<footer>`) forward refs directly to their native `HTMLElement` instances.

| Component | Method | Signature | Description |
| --- | --- | --- | --- |
| `Layout` / `LayoutContent` / `LayoutSider` | `scrollTo` | `((options: ScrollToOptions) => void) & ((x: number, y: number) => void)` | Scrolls the container using either native `scrollTo(options)` or `scrollTo(x, y)` |

## Types

```ts
import {
  Layout,
  LayoutContent,
  LayoutFooter,
  LayoutHeader,
  LayoutSider,
  type LayoutContentInstance,
  type LayoutContentProps,
  type LayoutFooterInstance,
  type LayoutFooterProps,
  type LayoutHeaderInstance,
  type LayoutHeaderProps,
  type LayoutInstance,
  type LayoutProps,
  type LayoutSiderInstance,
  type LayoutSiderProps,
} from '@cedar-design/ui-react'
```

## Responsive sider

Breakpoint subscriptions begin after mounting; SSR retains the initial `collapsed` or `defaultCollapsed` state. Changing `breakpoint` immediately evaluates the current viewport, and removing it stops automatic responses while preserving the current collapsed state. The `xs` breakpoint requests collapse at widths up to `575px`, whereas other breakpoints request collapse below their minimum width, consistently collapsing on narrow viewports.

`onBreakpoint` reports the current narrow-screen state on initial subscription and breakpoint configuration changes, then on matching-state transitions, independently of `collapsed`. `onCollapsedChange` and `onCollapse(..., 'responsive')` fire only when the target differs from the current shown collapsed state. Controlled mode waits for the parent to update `collapsed`; environmental breakpoint notifications still fire if the parent declines a state request.

## Resizable sider width ownership

When `resizeDirections` is provided, `LayoutSider` owns the active width: expanded mode retains the most recently resized pixel width, collapsed mode applies `collapsedWidth` and removes resize handles, and expanding again restores the latest expanded width. Collapsing and expanding preserve mounted content nodes and input state, and `collapsedWidth={0}` keeps the recovery trigger accessible outside the inert content region. When the `width` prop value changes (`!Object.is`), temporary drag adjustments are cleared in favor of the new numeric or CSS length value; controlled `collapsed` continues waiting for parent writeback. Transform-mode content width and translation synchronize with the latest expanded width.

At runtime, non-finite or negative `width` / `collapsedWidth` values fall back to `200` / `48`, invalid `breakpoint` names are ignored without subscribing, and media queries measure against the sidebar's own document window (`ownerDocument.defaultView`) so embedded `iframe` previews work reliably. Built-in trigger `aria-label` strings read `locale.layout.expandSider` and `locale.layout.collapseSider` from the enclosing `ConfigProvider`. Public `Props` extend native HTML attributes with typed callbacks, and `resizeDirections` reuses `ResizeBoxDirection[]`.

```ts
import type { LayoutProps, LayoutSiderProps } from '@cedar-design/ui-react'

const layout: LayoutProps = {
  onScroll: (event) => event.preventDefault(),
}
const sider: LayoutSiderProps = {
  resizeDirections: ['right'],
  onCollapse: (collapsed, reason) => console.log(collapsed, reason),
}
```

## CSS Variables

Sider text, background, and its collapse trigger follow the current theme. Variables whose names contain `light` can be overridden in both light and dark themes. Use `--c-layout-sider-light-box-shadow` for the Sider shadow, or `none` to disable it. `bordered` and `--c-layout-border-color` control borders independently.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable | Default / condition | Affected styles |
| --- | --- | --- |
| `--c-layout-border-color` | `var(--c-sys-color-border-default)` | `border-bottom`, `border-left`, `border-right`, `border-top` |
| `--c-layout-color-focus` | `var(--c-sys-color-action-primary)` | Component styling |
| `--c-layout-font-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-layout-sider-background-color-light` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-layout-sider-light-box-shadow` | `0 2px 5px 0 rgba(0, 0, 0, 0.08)` | `box-shadow` |
| `--c-layout-trigger-height` | `var(--c-size-12)` | `height`, `padding-bottom`, `width` |
| `--c-layout-trigger-light-border-color` | `var(--c-sys-color-surface-overlay)` | `border-top` |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-layout-border-color: var(--c-sys-color-border-default);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
