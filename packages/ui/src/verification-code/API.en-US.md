## API

Import `VerificationCode`, `VerificationCodeProps`, `VerificationCodeInstance`, and related types (`VerificationCodeType`, `VerificationCodeAlign`, `VerificationCodeVariant`, `VerificationCodeFormatter`, `VerificationCodeSeparator`) from `@cedar-design/ui-react/verification-code`. The stylesheet is `@cedar-design/ui-react/verification-code/style`.

The root element accepts native `HTMLAttributes<HTMLDivElement>` attributes (including `aria-label`, `aria-labelledby`, and `aria-describedby`). The first native cell declares `autocomplete="one-time-code"`, while other cells use `off`.

### VerificationCode Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled code value; use a string to preserve leading zeros. | `string \| null` | `-` |
| `defaultValue` | Initial code value in uncontrolled mode. | `string` | `''` |
| `length` | Number of input cells (positive integer). | `number` | `6` |
| `type` | Allowed character type (`VerificationCodeType`). | `'digit' \| 'text' \| 'alphanumeric'` | `'digit'` |
| `formatter` | Per-character formatter and validator (`VerificationCodeFormatter`); return a string to replace the character or `false` to skip it. | `(inputValue: string, index: number, value: string) => string \| boolean` | `-` |
| `masked` | Mask entered characters visually. | `boolean` | `false` |
| `maskSymbol` | Masking symbol shown when `masked` is enabled (uses the first character). | `string` | `'•'` |
| `gutter` | Spacing between adjacent cells (numbers are treated as `px`; `0` or `'0px'` enables compact collapsed-border mode). | `number \| string` | `-` |
| `align` | Horizontal alignment of the cell group (`VerificationCodeAlign`). | `'start' \| 'center' \| 'end'` | `'center'` |
| `size` | Cell input size (inherits from an enclosing `Form` when omitted). | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Cell input visual variant (`VerificationCodeVariant`). | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `disabled` | Disable interaction (inherits from form context when omitted). | `boolean` | `-` |
| `readOnly` | Make cells read-only (inherits from form context when omitted). | `boolean` | `-` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `ariaLabel` | Accessible name for the group (or pass native `aria-label`); a named group includes the cell position (such as `1/6`) in each cell's accessible label. | `string` | `-` |
| `autoFocus` | Focus the target cell automatically on mount. | `boolean` | `false` |
| `allowPaste` | Allow pasting text into the verification code cells. | `boolean` | `true` |
| `pasteTransform` | Transform pasted text before filtering by `type`. | `(text: string) => string` | `-` |
| `editMode` | Editing mode: `'direct'` edits in place; `'click'` and `'dblclick'` edit a draft in a popup and publish it on confirmation. Dismissing the editor also discards queued input and paste events from that editor. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled popup visibility in popup editing modes. | `boolean` | `-` |
| `defaultOpen` | Initial popup visibility in uncontrolled popup editing modes. | `boolean` | `false` |
| `popupContainer` | Mounting target for the popup editor, or `false` for inline mounting. | `string \| HTMLElement \| false` | `-` |
| `openTriggerTarget` | Interactive target that opens the popup editor. | `'field' \| 'icon'` | `'field'` |
| `placeholder` | Placeholder displayed on the popup editor trigger when empty. | `string` | `-` |
| `beforeCommit` | Commit guard receiving `{ value, previousValue }`, `done`, and `{ signal, event }` (with an `AbortSignal`); return a boolean decision, return a `Promise`, or call `done`. | `CommitGuard<string \| null>` | `-` |
| `clearable` | Show a clear action inside popup editing. | `boolean` | `false` |
| `emptyValue` | Value produced when clearing in popup editing (falls back to `defaultValue` when omitted). | `string \| null \| (() => string \| null)` | `-` |
| `emptyValues` | Empty value set used by the read presentation, popup trigger summary, and forms. | `readonly unknown[]` | `[null, undefined, '']` |
| `readPretty` | Render the read-only presentation view (inherits from form context when omitted). | `boolean` | `-` |
| `emptyText` | Fallback text displayed when the code is empty in read presentation or popup trigger mode. | `string` | `'-'` |

### VerificationCode Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `separator` | `(index: number, character: string) => ReactNode` | Render custom separator content after cell `index` (`0` to `length - 2`) using its current `character` (`VerificationCodeSeparator`). |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Custom renderer for the `readPretty` presentation, receiving the raw `value` and formatted display `text`. |

### VerificationCode Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Fired when the code value changes. |
| `onChange` | `(value: string \| null) => void` | Fired when the code value changes. |
| `onFinish` | `(value: string) => void` | Receives the complete code string once accepted; with a controlled `value`, the owner must accept the update first. |
| `onInput` | `(character: string, index: number, event: Event) => void` | Fired on character edits, receiving the character, zero-based cell index, and native event. |
| `onPaste` | `(value: string, event: ClipboardEvent) => void` | Fired on paste, receiving the transformed and filtered text along with the native `ClipboardEvent`. |
| `onOpenChange` | `(open: boolean) => void` | Fired when popup editor visibility changes are requested. |
| `onFocus` | `(event: FocusEvent<HTMLDivElement>) => void` | Fired when focus enters the verification code group. |
| `onBlur` | `(event: FocusEvent<HTMLDivElement>) => void` | Fired when focus leaves the verification code group. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Fired when clicking the group while not disabled. |

### VerificationCode Methods

Access `VerificationCodeInstance` (aliased as `VerificationCodeExpose`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focus a cell by zero-based `index`; omit `index` to target the first empty cell or the last cell (opens the popup editor first when in closed popup editing mode). |
| `blur` | `() => void` | Blur the currently focused cell input. |
| `reset` | `() => void` | Reset the code to an empty string when not disabled, read-only, or composing IME input. |

## Types

```ts
import {
  VerificationCode,
  type VerificationCodeAlign,
  type VerificationCodeEmits,
  type VerificationCodeExpose,
  type VerificationCodeFormatter,
  type VerificationCodeInstance,
  type VerificationCodeProps,
  type VerificationCodeSeparator,
  type VerificationCodeSlots,
  type VerificationCodeType,
  type VerificationCodeVariant,
} from '@cedar-design/ui-react'
```

```ts
export type VerificationCodeAlign = "start" | "center" | "end"
export type VerificationCodeVariant = InputProps["variant"]
export type VerificationCodeInstance = VerificationCodeExpose
export type VerificationCodeType = "digit" | "text" | "alphanumeric"
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                      | Default / condition                               | Affected styles                                                                                                             |
| --------------------------------------------- | ------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| `--c-verification-code-cell-background-color` | `var(--c-field-variant-outline-background-color)` | `background`, `background-color`                                                                                            |
| `--c-verification-code-cell-border-color`     | `var(--c-field-variant-outline-border-color)`     | `border`, `border-color`                                                                                                    |
| `--c-verification-code-cell-border-radius`    | `var(--c-field-border-radius)`                    | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--c-verification-code-cell-border-width`     | `var(--c-field-border-width)`                     | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `outline`, `padding-inline-start`            |
| `--c-verification-code-cell-height`           | `initial`                                         | `height`                                                                                                                    |
| `--c-verification-code-cell-max-width`        | `initial`                                         | `flex`                                                                                                                      |
| `--c-verification-code-gutter`                | `var(--c-sys-space-2)`                            | `gap`                                                                                                                       |
| `--c-verification-code-input-font-size`       | `initial`                                         | `font-size`                                                                                                                 |
| `--c-verification-code-input-text-color`      | `var(--c-field-control-text-color)`               | `color`                                                                                                                     |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-verification-code-cell-background-color: var(--c-field-variant-outline-background-color);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
