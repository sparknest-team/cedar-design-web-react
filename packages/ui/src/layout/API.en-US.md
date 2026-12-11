## Layout API

Import `Layout`, `LayoutHeader`, `LayoutFooter`, `LayoutContent`, `LayoutSider`, and their types from `@cedar-design/ui-react/layout`, and the stylesheet from `@cedar-design/ui-react/layout/style`.

### Layout Props

`Layout` groups page regions inside a `<section>` element, and descendant `Sider`s register automatically with the nearest enclosing `Layout`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `hasSider` | `boolean` | - | Prepares horizontal sidebar layout in server-rendered HTML or reserves horizontal layout explicitly. |
| `scrollable` | `boolean` | `false` | Makes the layout container an independently scrollable keyboard focus target (an explicit `tabIndex` takes precedence). |

### Layout Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Layout regions (`Header`, `Sider`, `Content`, `Footer`, or nested `Layout`). |

### Layout Instance Methods

Access scroll controls via `ref` (`LayoutInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `scrollTo` | `((options: ScrollToOptions) => void) & ((x: number, y: number) => void)` | Scrolls the container using either native `scrollTo(options)` or `scrollTo(x, y)`. |

### LayoutHeader and LayoutFooter Props

Use `Layout.Header` / `LayoutHeader` to render a `<header>` region and `Layout.Footer` / `LayoutFooter` to render a `<footer>` region.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `bordered` | `boolean` | `false` | Renders a separator border along the header or footer edge. |

### LayoutHeader and LayoutFooter Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Content rendered inside the header or footer. |

### LayoutHeader and LayoutFooter Ref

`LayoutHeader`'s `ref` (`LayoutHeaderInstance`) and `LayoutFooter`'s `ref` (`LayoutFooterInstance`) point directly to the native `<header>` and `<footer>` (`HTMLElement`) elements respectively.

### LayoutContent Props

Use `Layout.Content` or `LayoutContent` to render a `<main>` content region.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `scrollable` | `boolean` | `false` | Makes the content region an independently scrollable keyboard focus target (an explicit `tabIndex` takes precedence). |

### LayoutContent Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Main region content. |

### LayoutContent Instance Methods

Access scroll controls via `ref` (`LayoutContentInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `scrollTo` | `((options: ScrollToOptions) => void) & ((x: number, y: number) => void)` | Scrolls the main region using either native `scrollTo(options)` or `scrollTo(x, y)`. |

### LayoutSider Props

Use `Layout.Sider` or `LayoutSider` to render a collapsible sidebar.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `width` | `number \| string` | `200` | Expanded sidebar width (`200px` by default; accepts pixel numbers or CSS lengths). |
| `collapsedWidth` | `number` | `48` | Collapsed width in pixels; a `0` width makes collapsed content `inert`. |
| `placement` | `'left' \| 'right'` | `'left'` | Sidebar placement side. |
| `bordered` | `boolean` | `false` | Renders a separator border on the sidebar edge. |
| `collapseMode` | `'width' \| 'transform'` | `'width'` | `'width'` resizes the content container, whereas `'transform'` preserves the expanded content width while sliding. |
| `resizeDirections` | `ResizeBoxDirection[]` | - | Enables resize handles along specified edges while expanded and preserves the resized width across collapse/expand cycles. |
| `collapsed` | `boolean` | - | Controlled collapsed state; apply requested values via `onCollapsedChange` or `onCollapse`. |
| `defaultCollapsed` | `boolean` | `false` | Initial uncontrolled collapsed state. |
| `collapsible` | `boolean` | `false` | Enables collapsing and renders the built-in toggle button. |
| `hideTrigger` | `boolean` | `false` | Hides the built-in collapse toggle button while keeping collapse active. |
| `reverseArrow` | `boolean` | `false` | Reverses the direction of the built-in toggle arrow. |
| `breakpoint` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | - | Optional responsive collapse breakpoint measured against the sidebar's own document viewport. |

### LayoutSider Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Sidebar navigation or panel content. |
| `trigger` | `(collapsed: boolean) => ReactNode` | Custom renderer supplying content inside the toggle button, receiving the current `collapsed` boolean. |

### LayoutSider Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onCollapsedChange` | `(collapsed: boolean) => void` | Fires when a collapse state change is requested. |
| `onCollapse` | `(collapsed: boolean, reason: 'clickTrigger' \| 'responsive') => void` | Fires with the next collapsed state and its cause (`'clickTrigger'` or `'responsive'`). |
| `onBreakpoint` | `(collapsed: boolean) => void` | Fires when the viewport crosses the configured `breakpoint`. |

### LayoutSider Instance Methods

Access scroll controls via `ref` (`LayoutSiderInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `scrollTo` | `((options: ScrollToOptions) => void) & ((x: number, y: number) => void)` | Scrolls the sidebar body using either native `scrollTo(options)` or `scrollTo(x, y)`. |
