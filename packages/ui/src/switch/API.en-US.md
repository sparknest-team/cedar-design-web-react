## API

Import `Switch`, `SwitchProps`, `SwitchValue`, `SwitchSize`, `SwitchVariant`, `SwitchInstance`, and `SwitchBeforeChange` from `@cedar-design/ui-react/switch`. The component stylesheet is `@cedar-design/ui-react/switch/style`.

Calling `event.preventDefault()` in `onClick` cancels the toggle for pointer, `Enter`, and `Space` activation; a cancelled activation does not run `beforeChange`. Content rendered through a Portal outside the switch button DOM receives independent click, keyboard, and focus events.

### Switch Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled switch state value (`SwitchValue = string \| number \| boolean`). | `SwitchValue \| null` | `-` |
| `defaultValue` | Initial state value in uncontrolled mode; falls back to `uncheckedValue` when omitted. | `SwitchValue` | `uncheckedValue` |
| `checkedValue` | Value representing the checked state (boolean, string, or number). | `SwitchValue` | `true` |
| `uncheckedValue` | Value representing the unchecked state (boolean, string, or number). | `SwitchValue` | `false` |
| `shape` | Track and thumb corner shape. | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `variant` | Visual style variant of the switch. | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` |
| `size` | Switch size; inherits from context when omitted (`xs` maps to `sm`, `xl` maps to `lg`). | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `status` | Semantic status color when checked; preserves default look when omitted. | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `ripple` | Enables ripple feedback on the handle when activated. | `boolean` | `true` |
| `handleElevation` | Shadow elevation on the handle; `true` equals `2`, `false` disables shadow, and numbers are clamped to `0–24`. | `boolean \| number` | `true` |
| `checkedColor` | Custom track color when checked. | `string` | `-` |
| `uncheckedColor` | Custom track color when unchecked. | `string` | `-` |
| `loadingColor` | Custom color for the loading indicator. | `string` | `-` |
| `disabled` | Disables the switch and blocks activation. | `boolean` | `false` |
| `readOnly` | Prevents state toggling while still allowing focus and `onClick` notifications. | `boolean` | `false` |
| `loading` | Marks the switch as loading, blocking activation and replacing the handle icon with a spinner. | `boolean` | `false` |
| `aria-label` | Accessible name for an icon-only switch when no visible label is associated. | `string` | `-` |
| `beforeChange` | Pre-toggle guard with signature `(payload: { value: SwitchValue; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>`. Return a boolean or Promise, or call `done`; `false` or rejection cancels the attempt, and repeat activation is blocked while pending. | `SwitchBeforeChange` | `-` |
| `editMode` | Field editing mode; `click` or `dblclick` enables deferred popup editing. Consecutive interactions in an open editor each update the latest draft; canceling the editor discards queued click and keyboard events. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the deferred editor popup. | `boolean` | `-` |
| `defaultOpen` | Initial visibility of the deferred editor popup in uncontrolled mode. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred editor popup; pass `false` to mount inline. | `string \| HTMLElement \| false` | `-` |
| `beforeCommit` | Commit validation guard before saving a deferred edit. | `(payload: { value: SwitchValue \| null; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>` | `-` |
| `clearable` | Enables clearing in deferred editing mode. | `boolean` | `false` |
| `emptyValues` | Values treated as empty for read presentation and empty-state display. | `readonly unknown[]` | `[null, undefined, '']` |
| `emptyValue` | Value (or factory) written on clear; falls back to `uncheckedValue` when omitted. | `SwitchValue \| null \| (() => SwitchValue \| null)` | `uncheckedValue` |
| `readPretty` | Renders the formatted read-only presentation view. | `boolean` | `false` |
| `emptyText` | Fallback text displayed when the value is empty in `readPretty` or deferred editing trigger view. | `string` | `'-'` |

### Switch Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `checkedText` | `ReactNode` | Track text displayed when checked; hidden in the `line` variant and `sm` size. |
| `uncheckedText` | `ReactNode` | Track text displayed when unchecked; hidden in the `line` variant and `sm` size. |
| `checkedIcon` | `ReactNode` | Handle icon when checked; replaced by the loading indicator while loading or pending. |
| `uncheckedIcon` | `ReactNode` | Handle icon when unchecked; replaced by the loading indicator while loading or pending. |
| `renderRead` | `(value: SwitchValue \| null) => ReactNode` | Custom renderer for the `readPretty` view. |

### Switch Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement> \| KeyboardEvent<HTMLButtonElement>) => void` | Notified first on allowed pointer or keyboard (`Enter` / `Space`) activation. While an IME is composing text, `Enter` and `Space` are handled by the IME instead. |
| `onValueChange` | `(value: SwitchValue \| null) => void` | Called with the accepted value before `onChange`. |
| `onChange` | `(value: SwitchValue \| null, event: Event) => void` | Called after `onValueChange` with the accepted value and originating native event. |
| `onOpenChange` | `(open: boolean) => void` | Called when the deferred editor popup requests to open or close. |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement>) => void` | Called when the switch button receives focus (ignoring portalled descendants outside the button). |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement>) => void` | Called when the switch button loses focus (ignoring portalled descendants outside the button). |

### Switch Methods

`ref` (`SwitchInstance`, i.e., `HTMLButtonElement`) forwards the native `<button>` element in `direct` mode; in delayed editing (`click` or `dblclick`), it refers to the mounted switch button inside the open editor.

## Types

```ts
import {
  Switch,
  type SwitchBeforeChange,
  type SwitchInstance,
  type SwitchProps,
  type SwitchShape,
  type SwitchSize,
  type SwitchValue,
  type SwitchVariant,
} from '@cedar-design/ui-react'
```

```ts
export type SwitchValue = string | number | boolean
export type SwitchSize = "sm" | "md" | "lg"
export type SwitchShape = ControlShape
export type SwitchVariant = (typeof switchVariants)[number]
export type SwitchInstance = HTMLButtonElement
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                              | Default / condition                                                                                             | Affected styles                                                                     |
| ----------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `--c-switch-border-radius`                            | `var(--c-sys-radius-pill)`                                                                                      | `border-radius`                                                                     |
| `--c-switch-checked-text-color`                       | `var(--c-switch-text-color)`                                                                                    | `color`                                                                             |
| `--c-switch-disabled-opacity`                         | `0.5`                                                                                                           | `opacity`                                                                           |
| `--c-switch-duration`                                 | `var(--c-sys-motion-duration-standard)`                                                                         | `transition`                                                                        |
| `--c-switch-focus-width`                              | `2px`                                                                                                           | Component styling                                                                   |
| `--c-switch-font-size`                                | `var(--c-sys-font-size-xs)`                                                                                     | `font-size`                                                                         |
| `--c-switch-gap`                                      | `var(--c-sys-space-2)`                                                                                          | `inset-inline-start`, `padding-inline`                                              |
| `--c-switch-handle-background-color`                  | `var(--c-sys-color-surface-default)`                                                                            | `background`, `color`                                                               |
| `--c-switch-handle-color`                             | `var(--c-sys-color-content-brand)`                                                                              | `color`                                                                             |
| `--c-switch-handle-size`                              | `16px`                                                                                                          | `height`, `inset-inline-start`, `padding-inline`, `width`                           |
| `--c-switch-height`                                   | `24px`                                                                                                          | `height`                                                                            |
| `--c-switch-hit-area`                                 | `0px`                                                                                                           | `inset`                                                                             |
| `--c-switch-line-handle-size`                         | `20px`                                                                                                          | `height`, `inset-inline-start`, `padding-inline`, `width`                           |
| `--c-switch-line-height`                              | `12px`                                                                                                          | `height`                                                                            |
| `--c-switch-loading-duration`                         | `1s`                                                                                                            | `animation`                                                                         |
| `--c-switch-outline-border-color`                     | `var(--c-sys-color-content-secondary)`                                                                          | `background`, `border`                                                              |
| `--c-switch-outline-border-width`                     | `var(--c-sys-border-width)`                                                                                     | `border`                                                                            |
| `--c-switch-ripple-duration`                          | `400ms`                                                                                                         | `animation`                                                                         |
| `--c-switch-ripple-scale`                             | `2.4`                                                                                                           | `transform`                                                                         |
| `--c-switch-shadow-color`                             | `#0003`                                                                                                         | Component styling                                                                   |
| `--c-switch-size-lg-scale`                            | `1.2`                                                                                                           | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--c-switch-size-sm-scale`                            | `0.8`                                                                                                           | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--c-switch-status-danger-color`                      | `var(--c-sys-color-status-danger)`                                                                              | `background`, `border-color`, `color`                                               |
| `--c-switch-status-danger-handle-background-color`    | `var(--c-switch-handle-background-color)`                                                                       | `background`                                                                        |
| `--c-switch-status-danger-handle-color`               | `var(--c-switch-status-danger-color)`                                                                           | `color`                                                                             |
| `--c-switch-status-danger-text-color`                 | `var(--c-sys-color-content-on-danger)`                                                                          | `color`                                                                             |
| `--c-switch-status-default-color`                     | `var(--c-sys-color-status-default)`                                                                             | `background`, `border-color`, `color`                                               |
| `--c-switch-status-default-handle-background-color`   | `var(--c-switch-handle-background-color)`<br>`var(--c-sys-color-surface-default)` (`:root[cedar-theme='dark']`) | `background`                                                                        |
| `--c-switch-status-default-handle-color`              | `var(--c-switch-status-default-color)`<br>`var(--c-sys-color-content-primary)` (`:root[cedar-theme='dark']`)    | `color`                                                                             |
| `--c-switch-status-default-text-color`                | `var(--c-sys-color-content-on-default)`                                                                         | `color`                                                                             |
| `--c-switch-status-info-color`                        | `var(--c-sys-color-status-info)`                                                                                | `background`, `border-color`, `color`                                               |
| `--c-switch-status-info-handle-background-color`      | `var(--c-switch-handle-background-color)`                                                                       | `background`                                                                        |
| `--c-switch-status-info-handle-color`                 | `var(--c-switch-status-info-color)`                                                                             | `color`                                                                             |
| `--c-switch-status-info-text-color`                   | `var(--c-sys-color-content-on-info)`                                                                            | `color`                                                                             |
| `--c-switch-status-primary-color`                     | `var(--c-sys-color-action-primary)`                                                                             | `background`, `border-color`, `color`                                               |
| `--c-switch-status-primary-handle-background-color`   | `var(--c-switch-handle-background-color)`                                                                       | `background`                                                                        |
| `--c-switch-status-primary-handle-color`              | `var(--c-switch-status-primary-color)`                                                                          | `color`                                                                             |
| `--c-switch-status-primary-text-color`                | `var(--c-sys-color-content-on-action)`                                                                          | `color`                                                                             |
| `--c-switch-status-secondary-color`                   | `var(--c-sys-color-status-secondary)`                                                                           | `background`, `border-color`, `color`                                               |
| `--c-switch-status-secondary-handle-background-color` | `var(--c-switch-handle-background-color)`                                                                       | `background`                                                                        |
| `--c-switch-status-secondary-handle-color`            | `var(--c-switch-status-secondary-color)`                                                                        | `color`                                                                             |
| `--c-switch-status-secondary-text-color`              | `var(--c-sys-color-content-on-secondary)`                                                                       | `color`                                                                             |
| `--c-switch-status-success-color`                     | `var(--c-sys-color-status-success)`                                                                             | `background`, `border-color`, `color`                                               |
| `--c-switch-status-success-handle-background-color`   | `var(--c-switch-handle-background-color)`                                                                       | `background`                                                                        |
| `--c-switch-status-success-handle-color`              | `var(--c-switch-status-success-color)`                                                                          | `color`                                                                             |
| `--c-switch-status-success-text-color`                | `var(--c-sys-color-content-on-success)`                                                                         | `color`                                                                             |
| `--c-switch-status-tertiary-color`                    | `var(--c-sys-color-status-tertiary)`                                                                            | `background`, `border-color`, `color`                                               |
| `--c-switch-status-tertiary-handle-background-color`  | `var(--c-switch-handle-background-color)`                                                                       | `background`                                                                        |
| `--c-switch-status-tertiary-handle-color`             | `var(--c-switch-status-tertiary-color)`<br>`var(--c-sys-color-content-secondary)` (`:root[cedar-theme='dark']`) | `color`                                                                             |
| `--c-switch-status-tertiary-text-color`               | `var(--c-sys-color-content-on-tertiary)`                                                                        | `color`                                                                             |
| `--c-switch-status-warning-color`                     | `var(--c-sys-color-status-warning)`                                                                             | `background`, `border-color`, `color`                                               |
| `--c-switch-status-warning-handle-background-color`   | `var(--c-switch-handle-background-color)`                                                                       | `background`                                                                        |
| `--c-switch-status-warning-handle-color`              | `var(--c-switch-status-warning-color)`                                                                          | `color`                                                                             |
| `--c-switch-status-warning-text-color`                | `var(--c-sys-color-content-on-warning)`                                                                         | `color`                                                                             |
| `--c-switch-text-color`                               | `var(--c-sys-color-surface-default)`                                                                            | `color`                                                                             |
| `--c-switch-tonal-handle-color`                       | `var(--c-sys-color-surface-default)`                                                                            | `color`                                                                             |
| `--c-switch-tonal-text-color`                         | `var(--c-sys-color-content-secondary)`                                                                          | `color`                                                                             |
| `--c-switch-tonal-track-background-color`             | `var(--c-sys-color-surface-muted)`                                                                              | `background`                                                                        |
| `--c-switch-tonal-unchecked-handle-background-color`  | `var(--c-sys-color-content-secondary)`                                                                          | `background`                                                                        |
| `--c-switch-track-active-background-color`            | `var(--c-sys-color-accent)`                                                                                     | `background`, `border-color`                                                        |
| `--c-switch-track-background-color`                   | `var(--c-sys-color-content-secondary)`                                                                          | `background`                                                                        |
| `--c-switch-track-error-background-color`             | `var(--c-sys-color-content-danger)`                                                                             | `background`, `border-color`                                                        |
| `--c-switch-width`                                    | `40px`                                                                                                          | `min-width`                                                                         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-switch-border-radius: var(--c-sys-radius-pill);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->

### Motion

Built-in motion follows `prefers-reduced-motion: reduce`. Reduced motion does not prevent loading-state or close-event updates.

### Track and handle colors

| Variable suffix: --c-switch- | Default system role | Responsibility                                                   |
| ---------------------------- | ------------------- | ---------------------------------------------------------------- |
| track-background             | content-secondary   | Ordinary unchecked solid track                                   |
| track-active-background      | content-brand       | Checked track and keyboard-focus ring                            |
| track-error-background       | content-danger      | Interactive error track and tonal error border                   |
| handle-background            | surface-default     | Ordinary/checked/error thumb fill                                |
| handle-color                 | content-brand       | Ordinary/checked/error thumb icon color                          |
| text-color                   | surface-default     | Text on a solid track                                            |
| checked-text-color           | switch-text-color   | Checked-track text; error retains existing foreground precedence |
| tonal-track-background       | surface-muted       | Tonal unchecked-track background                                 |
| tonal-border-color           | content-secondary   | Tonal unchecked border and thumb fill                            |
| tonal-text-color             | content-secondary   | Tonal unchecked-track text                                       |
| tonal-handle-color           | surface-default     | Tonal unchecked-thumb icon                                       |

Defaults use the corresponding system roles, such as var(--c-sys-color-content-secondary). Unchecked tonal uses tonal-text-color / tonal-handle-color; override both ordinary and tonal foregrounds when customizing every variant. Interactive error state uses paired text/handle colors, while disabled / loading suppresses error colors. Keep foregrounds readable on custom track colors.
