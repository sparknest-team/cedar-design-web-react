## Basic examples

### Basic usage

Typical page layouts combining header, content, sidebar, and footer regions.

<demo src="./__demos__/BasicLayout.en-US.tsx"></demo>

## Layout and arrangement

### Scroll

Constrain the layout height and enable scrollable on the content area; scrollTo accepts coordinates or native ScrollToOptions.

<demo src="./__demos__/ScrollableContent.en-US.tsx"></demo>

### Sider Options

placement adjusts sidebar position and arrow direction automatically; width mode resizes available content width while transform mode slides content, and zero-width collapse keeps the edge recovery trigger.

<demo src="./__demos__/SiderOptions.en-US.tsx"></demo>

## Content and presentation

### Resize

Enable drag-to-resize on the sidebar edge with resizeDirections.

<demo src="./__demos__/ResizableSider.en-US.tsx"></demo>

### Collapse

Control sidebar collapse state with collapsed and onCollapsedChange, or set an initial uncontrolled state with defaultCollapsed.

<demo src="./__demos__/CollapsibleSider.en-US.tsx"></demo>

## Additional examples

### Workspace layout

Workspace shell combining a custom prefix class header, resizable collapsible sidebar, and scrollable content region.

<demo src="./__demos__/WorkspaceLayoutDemo.en-US.tsx"></demo>

### Embedded sidebar breakpoint

Preview responsive breakpoint auto-collapse inside an isolated viewport frame.

<demo src="./__demos__/SiderBreakpointFrame.en-US.tsx"></demo>
