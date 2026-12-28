## API

Import `InputTag`, `InputTagProps`, and `InputTagInstance` from `@cedar-design/ui-react/input-tag`. The stylesheet is `@cedar-design/ui-react/input-tag/style`.

### InputTag Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled tag value accepting strings, numbers, or `InputTagData` objects (as an array in `multiple` mode). | `InputTagValue` (`InputTagItem \| InputTagItem[] \| null`) | - |
| `defaultValue` | Initial uncontrolled value (`[]` when `multiple` is `true`, `null` otherwise). | `InputTagValue` | - |
| `multiple` | Stores an array of tags when `true`, or a single tag item when `false`. | `boolean` | `true` |
| `inputValue` | Controlled query or entry text managed independently of selected tags. | `string` | - |
| `defaultInputValue` | Initial uncontrolled query or entry text. | `string` | `""` |
| `retainInputValue` | Retains the input text after tag creation and/or on blur. | `boolean \| { create?: boolean; blur?: boolean }` | `false` |
| `uniqueValue` | Prevents duplicate tag values when `true`. | `boolean` | `false` |
| `maxTagCount` | Maximum visible tag count (non-negative integer); collapses display only without restricting stored values (`0` shows all). | `number` | `0` |
| `tagNowrap` | Prevents selected tags from wrapping onto multiple lines. | `boolean` | `false` |
| `clearable` | Enables the clear button when non-empty and editable. | `boolean` | `false` |
| `emptyValue` | Resulting value on clear, or a factory computing it; if the clear callback or factory synchronously replaces the value, locks the field, or removes it, the pending clear is cancelled. | `InputTagValue \| (() => InputTagValue)` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `options` | Option array or async loader receiving `(query, { signal })`. Disabling an enclosing native `fieldset` cancels queued and running searches and prevents selecting stale candidates. | `readonly InputTagOption[] \| InputTagOptionsLoader` | - |
| `minSearchLength` | Minimum character count required to trigger candidate search (non-negative integer). | `number` | `1` |
| `searchDelay` | Debounce delay in milliseconds before candidate search runs (finite non-negative number). | `number` | `250` |
| `autoCommitSingle` | Auto-commits when search resolves to a single enabled option. Rapid arrow keys advance from the latest highlight while skipping disabled options, and dismissed candidates ignore queued `Enter` or pointer activation. | `boolean` | `false` |
| `fieldNames` | Maps custom property keys for `value`, `label`, `closable`, `disabled`, and `tagProps`. | `InputTagFieldNames` | - |
| `cachedOptions` | Cached option metadata map used to resolve labels for selected values. | `ReadonlyMap<string \| number, InputTagData>` | - |
| `fallbackOption` | Supplies fallback `InputTagData` when a selected value is absent from `options` and `cachedOptions`. | `(value: string \| number) => InputTagData \| null \| undefined` | - |
| `formatLabel` | Formats a `InputTagData` record into its plain-text label. | `(data: InputTagData) => string` | - |
| `editMode` | `'direct'` edits in place; `'click'` and `'dblclick'` edit a draft in a popup and publish on confirmation. The candidate list scrolls during keyboard navigation, selected tags can be confirmed while candidates are open, and consecutive removals delete the clicked occurrences. Cancelling the editor discards queued input, paste, and key events as well as selection, removal, and clear actions. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled visibility of the deferred popup editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled visibility of the deferred popup editor. | `boolean` | `false` |
| `popupContainer` | Mount target for the deferred popup editor (`false` renders inline). | `PopupContainer` | - |
| `beforeCommit` | Commit guard receiving `{ value, previousValue }`, `done`, and `{ signal }`; return a boolean, return a `Promise`, or call `done`. | `CommitGuard<InputTagValue>` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text shown for empty values in `readPretty` mode. | `string` | - |
| `size` | Field size. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `variant` | Field visual variant. | `'filled' \| 'outline' \| 'standard'` | - |
| `hint` | Enables floating hint presentation; disabled by default and suppressed when an outer form label is present. | `boolean` | `false` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `loading` | Displays loading feedback. | `boolean` | `false` |
| `loadingMode` | Loading indicator style. | `'default' \| 'line'` | `'default'` |
| `placeholder` | Input placeholder text. | `string` | - |
| `disabled` | Disables the field; inherits group or form state when omitted. | `boolean` | - |
| `readOnly` | Makes the field read-only; inherits group or form state when omitted. | `boolean` | - |

### InputTag Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderLabel` | `(data: InputTagData) => ReactNode` | Customizes the content rendered inside each selected tag. |
| `prefix` | `ReactNode` | Leading adornment inside the field. |
| `suffix` | `ReactNode` | Trailing adornment inside the field. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer. |
| `renderRead` | `(scope: { value: InputTagValue; text: string }) => ReactNode` | Custom `readPretty` renderer receiving `{ value, text }`. |

### InputTag Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: InputTagValue) => void` | Emits committed tag model updates. |
| `onChange` | `(value: InputTagValue, event: Event) => void` | Emits committed tag model updates along with the originating native event. |
| `onInputValueChange` | `(text: string, event: Event) => void` | Fires when the query or entry text changes. |
| `onPressEnter` | `(text: string, event: KeyboardEvent) => void` | Fires when `Enter` confirms entry text. |
| `onRemove` | `(value: string \| number \| undefined, event: Event) => void` | Fires when a tag is removed, receiving its value and the native event. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fires on keydown. If a key or confirmation callback updates suggestions, the original key uses the latest record; if the highlighted suggestion is removed, press `Enter` again to select from current suggestions. |
| `onClear` | `(event: Event) => void` | Fires when the clear button is activated. |
| `onSearch` | `(query: string) => void` | Observes candidate search queries. |
| `onLoadError` | `(error: unknown) => void` | Observes failures from an async `options` loader. |
| `onSelect` | `(value: string \| number, option: InputTagCandidate) => void` | Fires after a candidate is selected, receiving its value and candidate record. |
| `onOpenChange` | `(open: boolean) => void` | Fires when deferred popup editor visibility changes. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the input gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the input loses focus. |

### InputTag Methods

Access imperative controls via `ref` (`InputTagInstance`, which also exposes read-only `inputRef: HTMLInputElement | undefined`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the input; in deferred modes, `focus()` can request that a collapsed editor open. |
| `blur` | `() => void` | Blurs the active input. |

## Types

```ts
import {
  InputTag,
  type InputTagCandidate,
  type InputTagData,
  type InputTagEmits,
  type InputTagExpose,
  type InputTagFieldNames,
  type InputTagInstance,
  type InputTagItem,
  type InputTagOption,
  type InputTagOptionGroup,
  type InputTagOptionsLoader,
  type InputTagProps,
  type InputTagSlots,
  type InputTagValue,
} from '@cedar-design/ui-react'
```

```ts
export type InputTagItem = TagValue | InputTagData
export type InputTagValue = InputTagItem | InputTagItem[] | null
export type InputTagOption = InputTagItem | InputTagOptionGroup
```

## InputTag wrapper and content responsibilities

`InputTag` delegates its `outline`, `filled`, and `standard` outer field chrome to `FieldDecorator` variables (`--c-field-variant-{variant}-background`, `--c-field-border-radius`, `--c-field-placeholder-text-color`, `--c-field-clear-icon-color`, and `--c-field-clear-icon-size`). The `filled` variant uses `fill-1`, `fill-2`, and `fill-3` across default, hover, and focus states, while `Form` / `FormItem` manages validation messages.

`--c-input-tag-*` variables control inner content density, default tag backgrounds, and disabled text colors. Disabled styling takes precedence over focus styling. Five sizes (`xs`, `sm`, `md`, `lg`, `xl`) are supported; `xl` uses `32px` tags, `16px` input text, and `4px` vertical padding. Prefer the `size` prop for overall dimensions and `--c-input-tag-*` variables for inner tag styling.

Default text, disabled text, tag backgrounds, and focus backgrounds consume system semantic color tokens. Field disabled state does not override an explicit `color` or `status` set on an individual tag's `tagProps`—ensure sufficient text contrast when supplying custom tag colors. Field-level `disabled` and `readOnly` take precedence over `tagProps.closable` and `tagProps.checkable`, and tags that are `loading` or explicitly marked `closable: false` cannot be deleted with `Backspace`.

### Editing and confirmation

Configure editing behavior via `editMode`, following field > `FormItem` > `Form` precedence and defaulting to `'direct'`. Supported values are `'direct' | 'click' | 'dblclick'`. Non-direct modes (`editMode="click"` or `editMode="dblclick"`) open a popup editor near the field trigger (`Enter` or `F2` also opens it) and maintain an isolated draft; `onValueChange` and `onChange` fire only after confirmation, while cancelling (`Escape`), resetting, or enabling `readPretty` discards the draft.

`beforeCommit(payload, done, context)` can guard popup editor commits synchronously or asynchronously; inside a `FormItem`, candidate validation runs first and keeps the editor open when validation fails. `open`, `defaultOpen`, and `onOpenChange` control popup editor visibility, and `renderRead={({ value, text }) => ...}` customizes read-pretty output.

`readPretty` is an independent boolean prop alongside `readOnly` and `disabled`, inheriting from field > `FormItem` > `Form` (an explicit `false` overrides an enclosing `true`, defaulting to `false`). Read-pretty mode renders static presentation content with no active editor.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition                   | Affected styles                              |
| --------------------------------------------- | ------------------------------------- | -------------------------------------------- |
| `--c-input-tag-default-text-color`            | `var(--c-sys-color-content-primary)`  | `color`                                      |
| `--c-input-tag-text-color-disabled`           | `var(--c-sys-color-content-disabled)` | `color`                                      |
| `--c-input-tag-padding-horizontal`            | `4px`                                 | `padding-inline-end`, `padding-inline-start` |
| `--c-input-tag-size-lg-font-size`             | `14px`                                | `font-size`                                  |
| `--c-input-tag-size-lg-padding-vertical`      | `2px`                                 | `padding-bottom`, `padding-top`              |
| `--c-input-tag-size-lg-tag-height`            | `28px`                                | `line-height`, `max-height`, `min-height`    |
| `--c-input-tag-size-md-font-size`             | `14px`                                | `font-size`                                  |
| `--c-input-tag-size-md-padding-vertical`      | `2px`                                 | `padding-bottom`, `padding-top`              |
| `--c-input-tag-size-md-tag-height`            | `24px`                                | `line-height`, `max-height`, `min-height`    |
| `--c-input-tag-size-sm-font-size`             | `14px`                                | `font-size`                                  |
| `--c-input-tag-size-sm-padding-vertical`      | `2px`                                 | `padding-bottom`, `padding-top`              |
| `--c-input-tag-size-sm-tag-height`            | `20px`                                | `line-height`, `max-height`, `min-height`    |
| `--c-input-tag-size-xl-font-size`             | `16px`                                | `font-size`                                  |
| `--c-input-tag-size-xl-padding-vertical`      | `4px`                                 | `padding-bottom`, `padding-top`              |
| `--c-input-tag-size-xl-tag-height`            | `32px`                                | `line-height`, `max-height`, `min-height`    |
| `--c-input-tag-size-xs-font-size`             | `12px`                                | `font-size`                                  |
| `--c-input-tag-size-xs-padding-vertical`      | `0px`                                 | `padding-bottom`, `padding-top`              |
| `--c-input-tag-size-xs-tag-height`            | `20px`                                | `line-height`, `max-height`, `min-height`    |
| `--c-input-tag-tag-background-color`          | `var(--c-sys-color-surface-default)`  | `background-color`                           |
| `--c-input-tag-tag-background-color-disabled` | `var(--c-sys-color-state-hover)`      | `background-color`                           |
| `--c-input-tag-tag-background-color-focus`    | `var(--c-sys-color-state-hover)`      | Component styling                            |
| `--c-input-tag-tag-border-color`              | `var(--c-sys-color-fill-default)`               | `border-color`                               |
| `--c-input-tag-tag-border-color-disabled`     | `var(--c-sys-color-fill-default)`               | `border-color`                               |
| `--c-input-tag-tag-border-color-focus`        | `var(--c-sys-color-state-hover)`      | Component styling                            |
| `--c-input-tag-tag-font-size`                 | `12px`                                | `font-size`                                  |
| `--c-input-tag-tag-margin-right`              | `4px`                                 | `margin-inline-end`                          |
| `--c-input-tag-tag-margin-vertical`                  | `2px`                                 | `margin-bottom`, `margin-top`, `max-height`  |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-input-tag-default-text-color: var(--c-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
