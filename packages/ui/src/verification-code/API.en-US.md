## VerificationCode API

Import `VerificationCode`, `VerificationCodeProps`, `VerificationCodeInstance`, and related types (`VerificationCodeType`, `VerificationCodeAlign`, `VerificationCodeVariant`, `VerificationCodeFormatter`, `VerificationCodeSeparator`) from `@cedar-design/ui-react/verification-code`. The stylesheet is `@cedar-design/ui-react/verification-code/style`.

The root element accepts native `HTMLAttributes<HTMLDivElement>` attributes (including `aria-label`, `aria-labelledby`, and `aria-describedby`). The first native cell declares `autocomplete="one-time-code"`, while other cells use `off`.

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | `-` | Controlled code value; use a string to preserve leading zeros. |
| `defaultValue` | `string` | `''` | Initial code value in uncontrolled mode. |
| `length` | `number` | `6` | Number of input cells (positive integer). |
| `type` | `'digit' \| 'text' \| 'alphanumeric'` | `'digit'` | Allowed character type (`VerificationCodeType`). |
| `formatter` | `(inputValue: string, index: number, value: string) => string \| boolean` | `-` | Per-character formatter and validator (`VerificationCodeFormatter`); return a string to replace the character or `false` to skip it. |
| `masked` | `boolean` | `false` | Mask entered characters visually. |
| `maskSymbol` | `string` | `'•'` | Masking symbol shown when `masked` is enabled (uses the first character). |
| `gutter` | `number \| string` | `-` | Spacing between adjacent cells (numbers are treated as `px`). |
| `align` | `'start' \| 'center' \| 'end'` | `'center'` | Horizontal alignment of the cell group (`VerificationCodeAlign`). |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Cell input size (inherits from an enclosing `Form` when omitted). |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Cell input visual variant (`VerificationCodeVariant`). |
| `disabled` | `boolean` | `-` | Disable interaction (inherits from form context when omitted). |
| `readOnly` | `boolean` | `-` | Make cells read-only (inherits from form context when omitted). |
| `error` | `boolean` | `-` | Display error styling (inherits from form validation state when omitted). |
| `ariaLabel` | `string` | `-` | Accessible name for the group (or pass native `aria-label`); a named group includes the cell position (such as `1/6`) in each cell's accessible label. |
| `autoFocus` | `boolean` | `false` | Focus the target cell automatically on mount. |
| `allowPaste` | `boolean` | `true` | Allow pasting text into the verification code cells. |
| `pasteTransform` | `(text: string) => string` | `-` | Transform pasted text before filtering by `type`. |
| `textColor` | `string` | `-` | Custom text color for cell inputs. |
| `focusColor` | `string` | `-` | Custom border/highlight color when a cell is focused. |
| `blurColor` | `string` | `-` | Custom color when a cell is blurred. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode: `'direct'` edits in place; `'click'` and `'dblclick'` edit a draft in a popup and publish it on confirmation. Dismissing the editor also discards queued input and paste events from that editor. |
| `open` | `boolean` | `-` | Controlled popup visibility in popup editing modes. |
| `defaultOpen` | `boolean` | `false` | Initial popup visibility in uncontrolled popup editing modes. |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | Mounting target for the popup editor, or `false` for inline mounting. |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | Interactive target that opens the popup editor. |
| `placeholder` | `string` | `-` | Placeholder displayed on the popup editor trigger when empty. |
| `beforeCommit` | `CommitGuard<string \| null>` | `-` | Commit guard receiving `{ value, previousValue }`, `done`, and `{ signal, event }` (with an `AbortSignal`); return a boolean decision, return a `Promise`, or call `done`. |
| `clearable` | `boolean` | `false` | Show a clear action inside popup editing. |
| `emptyValue` | `string \| null \| (() => string \| null)` | `-` | Value produced when clearing in popup editing (falls back to `defaultValue` when omitted). |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | Empty value set used by the read presentation, popup trigger summary, and forms. |
| `readPretty` | `boolean` | `-` | Render the read-only presentation view (inherits from form context when omitted). |
| `emptyText` | `string` | `'-'` | Fallback text displayed when the code is empty in read presentation or popup trigger mode. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `separator` | `(index: number, character: string) => ReactNode` | Render custom separator content after cell `index` (`0` to `length - 2`) using its current `character` (`VerificationCodeSeparator`). |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Custom renderer for the `readPretty` presentation, receiving the raw `value` and formatted display `text`. |

### Event Callbacks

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

### Instance Methods

Access `VerificationCodeInstance` (aliased as `VerificationCodeExpose`) via `ref`:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | Focus a cell by zero-based `index`; omit `index` to target the first empty cell or the last cell (opens the popup editor first when in closed popup editing mode). |
| `blur` | `() => void` | Blur the currently focused cell input. |
| `reset` | `() => void` | Reset the code to an empty string when not disabled, read-only, or composing IME input. |
