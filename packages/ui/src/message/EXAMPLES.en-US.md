Show brief feedback about an action.

## Basic examples

### Basic usage

Call `Message(...)` or a status shorthand method directly to display a lightweight feedback message.

<demo src="./__demos__/MessageBasicService.en-US.tsx"></demo>

## Appearance and states

### Type

Statuses are unified as `default / primary / info / success / warning / danger`. Imperative calls use `Message.error(...)` while the declarative component prop uses `status="danger"`; call `Message(...)` directly for neutral feedback without a `normal` alias.

<demo src="./__demos__/MessageStatuses.en-US.tsx"></demo>

### Variant

The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border).

Exceptions thrown by `onClose` or `onClosed` notification callbacks do not retain closed entries or empty manager hosts. Resource cleanup is independent of callback execution.

<demo src="./__demos__/MessageVariants.en-US.tsx"></demo>

### Appearance Lab

Enable the loading icon to set its display time in seconds. The example starts at 3 seconds, and entering `0` keeps the message open; seconds are converted to milliseconds for `duration`. Turn on `overlay` to block background clicks with either a regular or a loading message. Opacity ranges from `0` (transparent) to `1` (opaque) and starts at `0.6`.

Compare variants and statuses against identical content to inspect each combination.

<demo src="./__demos__/MessageAppearance.en-US.tsx"></demo>

## Layout and arrangement

### Location

Supports `top`, `center`, and `bottom` viewport positions.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Content, icons, and close-button spacing follow reading order. Direction changes do not alter message status, timers, or closing behavior. Imperative calls use explicit configuration or document direction.

<demo src="./__demos__/MessagePositions.en-US.tsx"></demo>

## Content and presentation

### Time

`duration` is specified in milliseconds, with `0` keeping the message open; `Message.loading(...)` defaults to `0`. Only finite positive `duration` values schedule automatic dismissal.

Display deadlines are independent of CSS enter and leave transitions: restarting, hover-pausing, clearing, or unmounting invalidates prior timer callbacks, and the service waits for actual leave completion before unmounting and invoking `onClosed`. Entries closed or cleared before mounting clean up immediately while still notifying `onClosed`. With reduced motion enabled, built-in transitions and icon fade-in are disabled while static position, colors, and display duration are preserved.

<demo src="./__demos__/MessageDuration.en-US.tsx"></demo>

### Update

Within the same mount container and position, reusing an `id` updates the existing instance in place without creating duplicate DOM nodes. The full display duration restarts only when `resetOnUpdate` is `true`.

<demo src="./__demos__/MessageUpdateInPlace.en-US.tsx"></demo>

### Pause On Hover

`pauseOnHover` saves the remaining duration while hovered and resumes from that remainder when the pointer leaves instead of restarting the full duration.

<demo src="./__demos__/MessageHoverPause.en-US.tsx"></demo>

### Component

Declarative `Message.Component` lets application state control visibility via `open` and `onOpenChange`, supporting `icon`, `action`, and full open/close lifecycle callbacks.

`Message.Component` forwards `id`, `className`, `style`, `aria-*`, and native DOM event handlers to its rendered `role="alert"` region once while retaining required internal roles and classes; component lifecycle callbacks such as `onOpen` are not bound as DOM listeners. Native attributes update with parent renders in both inline (`popupContainer={false}`) and portaled modes. `dir` continues to determine reading direction. A service call `id` identifies the queue entry for updates and is separate from a component's native DOM `id`.

<demo src="./__demos__/MessageInline.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

Pass a custom React node or render function to `icon` to replace the built-in status icon.

<demo src="./__demos__/MessageCustomIcon.en-US.tsx"></demo>

## Interaction and control

### Closable

Enable `closable` to display a close button, and customize its accessible label with `closeButtonAriaLabel` when needed.

<demo src="./__demos__/MessageClosable.en-US.tsx"></demo>

### Loading

`Message.loading(...)` stays open by default and returns a handle with `close()`; multiple messages stack in chronological order within the same position queue and can be dismissed individually.

<demo src="./__demos__/MessageLoading.en-US.tsx"></demo>

<demo src="./__demos__/MessageBatch.en-US.tsx"></demo>
