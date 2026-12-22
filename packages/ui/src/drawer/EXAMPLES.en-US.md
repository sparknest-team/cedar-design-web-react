A side panel sliding in from an edge of its container, supporting declarative controlled or uncontrolled rendering, `Drawer.open` imperative calls, and cancellable `beforeClose` guards.

When the default header renders a custom `title` node, it associates that heading with the dialog via a unique ID, and text or render-function titles in `Drawer.open` follow the same rule. An explicit `ariaLabel` takes precedence, while a string `title` also names the dialog. When hiding the header (`header={false}`) or replacing it with a custom `header` node, provide `ariaLabel` explicitly.

`DrawerConfig` supports the same `dir`, `ariaLabel`, `closeButtonAriaLabel`, `overlayAnimationName`, and `onGuardError(error, action)` callback as the component; updating a guard never reopens a closed drawer.

## Basic examples

### Basic

<demo src="__demos__/DrawerDemo.en-US.tsx"></demo>

## Sizing and positioning

### Drawer size and placement

Control left and right panels with `width` and top and bottom panels with `height`. Physical `left` and `right` placements stay anchored to their screen edges while header, body, and footer inherit the nearest `dir="ltr|rtl"` reading direction.

<demo src="__demos__/Placement.en-US.tsx"></demo>

### Popup Container

`popupContainer` accepts a CSS selector, a DOM element, or `false` to keep the drawer mounted in place.

<demo src="__demos__/Container.en-US.tsx"></demo>

## Content and nesting

### Nest Drawer

<demo src="__demos__/Nested.en-US.tsx"></demo>

### Custom Node

<demo src="__demos__/Custom.en-US.tsx"></demo>

### Header and footer dividers

Toggle header and footer dividers independently via `topDivider` and `bottomDivider`; both default to `false`.

<demo src="__demos__/Dividers.en-US.tsx"></demo>

### Function Call

<demo src="__demos__/Programmatic.en-US.tsx"></demo>

## Closing and async control

### Guard Protocol

`beforeClose({ action }, done, context)` intercepts close requests via a boolean return value, a `Promise`, or `done()`, managing loading feedback and `aria-busy` while pending.

<demo src="__demos__/Guard.en-US.tsx"></demo>
