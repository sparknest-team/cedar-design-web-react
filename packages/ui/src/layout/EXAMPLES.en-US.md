Arrange a page into a header, sidebar, content area, and footer.

## Basic examples

### Basic usage

Typical page layouts combining header, content, sidebar, and footer regions.

<demo src="./__demos__/BasicLayout.en-US.tsx"></demo>

## Layout and arrangement

### Scroll

Constrain the layout height and enable `scrollable` on the content area; `scrollTo` accepts coordinates or native `ScrollToOptions`.

<demo src="./__demos__/ScrollableContent.en-US.tsx"></demo>

### Sider Options

`placement` adjusts sidebar position and arrow direction automatically; `width` mode resizes available content width while `transform` mode slides content, and zero-width collapse keeps the edge recovery trigger while making hidden content inert. `breakpoint` subscribes to narrow viewports after mount to request responsive collapse.

<demo src="./__demos__/SiderOptions.en-US.tsx"></demo>

## Content and presentation

### Resize

Enable drag-to-resize on the sidebar edge with `resizeDirections`. Collapsing hides resize handles and expanding restores the most recent expanded width.

<demo src="./__demos__/ResizableSider.en-US.tsx"></demo>

### Collapse

Control sidebar collapse state with `collapsed` and `onCollapsedChange`, or set an initial uncontrolled state with `defaultCollapsed`.

<demo src="./__demos__/CollapsibleSider.en-US.tsx"></demo>
