With `draggable` enabled, title inputs, textareas, buttons, links with `href`, and editable content retain native pointer behavior and do not start a drag. The ordinary title area remains draggable. In non-centered mode, numeric `top={0}` is supported just like the string `"0px"`.

A modal dialog with matching declarative and programmatic APIs.

## Basic examples

### Basic

<demo src="__demos__/DialogDemo.en-US.tsx"></demo>

## Invocation and content

### Global

<demo src="__demos__/Service.en-US.tsx"></demo>

### Alert

<demo src="__demos__/Alert.en-US.tsx"></demo>

### Confirm

<demo src="__demos__/Confirm.en-US.tsx"></demo>

### Message

Set `status` to `info`, `success`, `warning`, or `danger` to display the matching icon; programmatic calls expose `Dialog.info()`, `.success()`, `.warning()`, and `.error()` (where `.error()` maps to `status: "danger"`).

<demo src="__demos__/Messages.en-US.tsx"></demo>

### Form

<demo src="__demos__/Form.en-US.tsx"></demo>

### Simple

`simple` provides a compact layout for short, action-focused dialogs.

<demo src="__demos__/Simple.en-US.tsx"></demo>

### Service popup containers

Function calls honor `popupContainer` from explicit configuration or `setDefaultOptions`, using the component's selector/`HTMLElement` resolution and missing/invalid-selector fallback to `body`. The default targets `body`; `false` renders inline in the service's own `body` host. `handle.update({ popupContainer })` moves the same dialog and preserves content state. Closing removes portaled content and its service host independently of notification callback results. A custom container controls DOM attachment; layout still follows Dialog positioning and its containing block.

<demo src="__demos__/DialogServiceContainer.en-US.tsx"></demo>

## Sizing and layout

### Dialog sizing and long content

Open one dialog at a time to compare widths, fullscreen layouts, and long-content boundaries.

<details>
<summary>Configuration notes and constraints</summary>

#### Dialog width

Customize the dialog width with `width`.

</details>

<demo src="__demos__/SizeComparison.en-US.tsx"></demo>

### No Padding

Customize body spacing and layout through `bodyClass` and `bodyStyle`.

<demo src="__demos__/Padding.en-US.tsx"></demo>

### Max Height

<demo src="__demos__/Height.en-US.tsx"></demo>

## Interaction and customization

### Draggable

Title dragging is controlled only by the initiating primary pointer. Disabling `draggable`, closing, entering fullscreen, losing pointer capture or owner-window focus, and unmounting all end the gesture and release listeners and capture. Re-enabling requires a new gesture; the previous pointer cannot resume it. Disabling preserves the current offset; fullscreen and post-close reset restore defaults. Listeners belong to the title element's document.

Inherits the nearest `dir="ltr|rtl"` and supports runtime changes and nested overrides. Content, titles, and action spacing use logical start/end edges, and portaled layers inherit their source direction. Closing, confirmation, cancellation, and pending state are unchanged by direction switches.

<demo src="__demos__/Draggable.en-US.tsx"></demo>

### Custom Footer

Pass a render function to `footer` to receive `{ confirm, cancel, close }` for composing custom footer actions.

<demo src="__demos__/Footer.en-US.tsx"></demo>

### Header and footer dividers

Open the panel and toggle the two switches independently. Both dividers start off.

<demo src="__demos__/Dividers.en-US.tsx"></demo>

### Custom Text

<demo src="__demos__/Labels.en-US.tsx"></demo>

### Advanced

Combine `footer`, `hideTitle`, `bodyClass` / `bodyStyle`, and `unmountOnClose` to control rendering behavior.

<demo src="__demos__/Advanced.en-US.tsx"></demo>

## Async actions and closing

### Async

<demo src="__demos__/AsyncClose.en-US.tsx"></demo>

### Guard Protocol

`beforeClose({ action }, done, context)` intercepts closing requests. A synchronous hook that only logs should explicitly `return true`; returning `undefined` synchronously waits for `done`, while a resolved `Promise<void>` allows closing.

Awaited `beforeClose` hooks show loading feedback and `aria-busy`. Rejection or failure restores interaction, and repeated input does not start the same operation again. Ordinary event return Promises do not participate in loading. Programmatic notification callbacks do not control task completion: service selection and closing results settle independently of callback errors, and closing completion always releases the owned host.

Promises and `done` share a single completion state: `false` or `done(false)` blocks closing, `true` or `done()` allows it, and a resolved `Promise<void>` allows it. Only the first completion takes effect; errors trigger `onGuardError`, and late results after cancellation or unmount are ignored. `context` exposes `signal` and the optional originating `event`.

<demo src="__demos__/DialogGuardProtocol.en-US.tsx"></demo>
