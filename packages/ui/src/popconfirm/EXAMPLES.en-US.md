A confirmation popup with `beforeConfirm` and `beforeCancel` hooks.

## Basic examples

### Basic

Provide a focusable trigger element as `children` (or via `renderReference` for composite triggers). Opening moves focus into the non-modal confirmation dialog; Tab reaches its buttons and Escape requests closure. When focus remains inside on closure, it returns to the trigger.

<demo src="./__demos__/PopconfirmDemo.en-US.tsx"></demo>

## Appearance and states

### Status

Set `status` to `info`, `success`, `warning`, or `danger` to display the corresponding status icon.

<demo src="./__demos__/PopconfirmStatus.en-US.tsx"></demo>

## Layout and arrangement

### Placement

Supports 12 placements and inherits the nearest `dir="ltr|rtl"` reading direction, aligning content and actions along logical edges.

<demo src="./__demos__/PopconfirmPlacement.en-US.tsx"></demo>

## Content and presentation

### Guard Protocol

`beforeConfirm(payload, done, context)` and `beforeCancel(payload, done, context)` accept a boolean return value, a `Promise`, or the `done` callback, showing loading feedback and `aria-busy` while pending.

<demo src="./__demos__/PopconfirmGuard.en-US.tsx"></demo>

## Customization and slots

### Custom

Customize confirm and cancel button labels via `confirmButtonText` and `cancelText`.

<demo src="./__demos__/PopconfirmCustom.en-US.tsx"></demo>
