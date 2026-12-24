Show brief feedback about an action.

## Basic examples

### Basic usage

Call `Message(...)` or a status shorthand method directly to display brief feedback.

<demo src="./__demos__/MessageBasicService.en-US.tsx"></demo>

## Appearance and states

### Type

Statuses are unified as `default / primary / info / success / warning / danger`. Imperative methods use `Message.error(...)` while the component prop uses `status="danger"`; call `Message(...)` directly for neutral feedback without a `normal` alias.

<demo src="./__demos__/MessageStatuses.en-US.tsx"></demo>

### Variant

The five variants are `default` (filled), `standard` (tinted with a subtle border), `text`, `outline`, and `tonal` (tinted without a border).

Exceptions from `onClose` or `onClosed` notification callbacks do not retain closed entries or empty manager hosts. Resource cleanup is independent of callback execution.

<demo src="./__demos__/MessageVariants.en-US.tsx"></demo>

### Appearance Lab

Enable the loading icon to set its display time in seconds. The example starts at 3 seconds. Enter `0` to keep the message open. The example converts seconds to milliseconds for the `duration` option. Turn on `overlay` to block background clicks with either a regular or a loading message. Opacity ranges from `0` (transparent) to `1` (opaque) and starts at `0.6`.

<demo src="./__demos__/MessageAppearance.en-US.tsx"></demo>

## Layout and arrangement

### Location

Supports `top`, `center`, and `bottom` viewport positions.

Inherits the nearest `dir="ltr|rtl"`, including runtime changes and local overrides. Content, icons, and close-button spacing follow reading order. Direction changes do not alter message type, timers, or closing. Programmatic calls use explicit configuration or document direction.

<demo src="./__demos__/MessagePositions.en-US.tsx"></demo>

## Content and presentation

### Time

`duration` is specified in milliseconds, with `0` keeping the message open; `Message.loading(...)` defaults to `0`.

<demo src="./__demos__/MessageDuration.en-US.tsx"></demo>

### Update

Within the same mount container and position, reusing an `id` updates the existing instance in place without creating duplicate DOM nodes. Setting `resetOnUpdate` to `true` restarts the full display duration on update.

<demo src="./__demos__/MessageUpdateInPlace.en-US.tsx"></demo>

### Pause On Hover

`pauseOnHover` preserves the remaining duration while hovered and resumes from that remainder when the pointer leaves.

<demo src="./__demos__/MessageHoverPause.en-US.tsx"></demo>

### Component

Declarative `Message.Component` controls visibility through `open` and `onOpenChange`, supporting `icon`, `action`, and lifecycle callbacks.

`Message.Component` forwards `id`, `className`, `style`, `aria-*`, and native event handlers to its actual `role="alert"` region. Each attribute is applied once while required internal roles and classes remain; component lifecycle callbacks such as `onOpen` are not bound as DOM listeners. Native attributes update with parent renders in both inline (`popupContainer={false}`) and portaled modes. `dir` continues to determine reading direction. A function service `id` identifies the message for updates and is separate from a component native DOM `id`.

<demo src="./__demos__/MessageInline.en-US.tsx"></demo>

## Customization and slots

### Custom Icon

Pass a custom React node or render function to `icon` to replace the built-in status icon.

<demo src="./__demos__/MessageCustomIcon.en-US.tsx"></demo>

## Interaction and control

### Closable

Enable `closable` to show a close button, and customize its accessible label via `closeButtonAriaLabel`.

<demo src="./__demos__/MessageClosable.en-US.tsx"></demo>

### Loading

`Message.loading(...)` stays open by default and returns a handle with `close()` to dismiss it once work completes.

<demo src="./__demos__/MessageLoading.en-US.tsx"></demo>

Multiple messages stack in the same position queue and each returned handle can close its own entry independently.

<demo src="./__demos__/MessageBatch.en-US.tsx"></demo>
