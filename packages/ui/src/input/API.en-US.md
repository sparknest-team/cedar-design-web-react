## Input API

Import `Input`, `InputPassword`, `InputGroup`, `InputGroupLabel`, and their types from `@cedar-design/ui-react/input`. Import `@cedar-design/ui-react/input/style` for styles.

### Input Props

`className` and `style` apply to the outer wrapper element, while `name`, `id`, `aria-*`, `data-*`, and other native input metadata pass through to the `<input>` element. Loading or pending commit states automatically set `aria-busy`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | Controlled text model accepting a string or `null`; a native form reset discards pending IME composition input. |
| `defaultValue` | `string` | `""` | Initial uncontrolled value used when `value` is omitted. |
| `type` | `'text' \| 'password' \| 'number' \| 'tel' \| 'email'` | `'text'` | Native input type; `'number'` still reports a string text model. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Field size; resolves from `Input`, `Input.Group`, `Form.Item`, `Form`, then `ConfigProvider` (nearest wins). |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | Field appearance variant; nearest configured field value wins, defaulting to `'outline'`. |
| `disabled` | `boolean` | - | Resolves from `Input`, `Input.Group`, then `Form.Item` and `Form`. A late composition result cannot update the value while a native `fieldset` disables the input; disabling a native `fieldset` also closes any deferred editor, discards its draft, and cancels a pending commit (controls inside the first `legend` follow the native HTML exception). |
| `readOnly` | `boolean` | - | Resolves from `Input`, `Input.Group`, then `Form.Item` and `Form`. Read-only inputs remain focusable; setting `disabled` or `readOnly` during IME composition clears uncommitted text while preserving the accepted value. |
| `error` | `boolean` | - | Applies error presentation; inherits form validation error state when omitted. |
| `hint` | `boolean` | - | Enables floating hint presentation (suppressed automatically when an outer form label is present). |
| `line` | `boolean` | `true` | Controls focus-line and border visibility. |
| `placeholder` | `string` | - | Native input placeholder hint. |
| `autoFocus` | `boolean` | `false` | Requests initial focus on mount. |
| `enterKeyHint` | `InputHTMLAttributes<HTMLInputElement>['enterKeyHint']` | - | Soft-keyboard Enter key label hint. |
| `textColor` | `string` | - | Custom input text color. |
| `focusColor` | `string` | - | Custom field color while focused. |
| `blurColor` | `string` | - | Custom field color while unfocused. |
| `clearable` | `boolean` | `false` | Shows a clear button when the field is editable and non-empty. |
| `emptyValue` | `string \| null \| (() => string \| null)` | - | Value emitted when clearing the field. |
| `emptyValues` | `readonly unknown[]` | - | Overrides the entire inherited empty-values list for display and built-in required validation. |
| `emptyText` | `string` | - | Fallback text rendered for an empty value in `readPretty` mode. |
| `maxLength` | `number \| { length: number; errorOnly?: boolean }` | `0` | A positive number limits input length; `{ length, errorOnly: true }` reports an overflow error without truncating text. |
| `showWordLimit` | `boolean` | `false` | Displays the character/word counter. |
| `wordLength` | `(value: string) => number` | - | Custom unit counting callback; a direct edit is discarded if it synchronously replaces the value, locks the input, or unmounts it. |
| `wordSlice` | `(value: string, maxLength: number) => string` | - | Matching custom truncation callback; a direct edit is discarded if it synchronously replaces the value, locks the input, or unmounts it. |
| `modelModifiers` | `{ trim?: boolean }` | `{}` | Set `{ trim: true }` to normalize leading and trailing whitespace on model updates and commits. |
| `loading` | `boolean` | `false` | Shows busy feedback while keeping the input editable. |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Busy feedback style: inline spinner or bottom progress line. |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Direct mode edits in place; `'click'` or `'dblclick'` opens a deferred popup editor. |
| `open` | `boolean` | - | Controlled visibility of the deferred editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled visibility of the deferred editor. |
| `popupContainer` | `string \| HTMLElement \| false` | - | Portal mount target for the deferred editor, or `false` to render locally. |
| `beforeCommit` | `(payload: { value: string \| null; previousValue: string \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal }) => void \| boolean \| Promise<void \| boolean>` | - | Approves or rejects a deferred draft via return value or `done(allowed)`; `context` supplies an `AbortSignal`. |
| `readPretty` | `boolean` | - | Displays a read-only representation instead of the editor. |
| `name` | `string` | - | Native `name` forwarded to the `<input>` element. |
| `id` | `string` | - | Native `id` forwarded to the `<input>` element. |
| `ariaLabel` | `string` | - | CamelCase accessible label alias. |
| `instanceRef` | `Ref<InputHandle>` | - | Exposes `focus()`, `blur()`, `select()`, and `inputRef`, including when a deferred editor is collapsed. |

### Input Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Content rendered before the native input; use native `<label>` or ARIA attributes when this content names or describes the field. |
| `suffix` | `ReactNode` | Content rendered after the native input; use native `<label>` or ARIA attributes when this content names or describes the field. |
| `loadingIcon` | `ReactNode` | Replaces the inline spinner when `loadingMode` is `'default'`. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear control renderer receiving `{ clear, buttonProps }` for an accessible button. |
| `renderRead` | `(value: string \| null) => ReactNode` | Custom `readPretty` renderer receiving the current string or `null`. |

### Input Event Callbacks

Cancelling a deferred popup editor discards queued input, paste, keyboard, and composition events, including text from an unfinished IME composition.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Publishes the suggested model (live as text changes in direct mode, or after confirmation in deferred mode). |
| `onChange` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement> \| SyntheticEvent<HTMLButtonElement>) => void` | Reports the same model publication alongside its React event (clearing or confirming can originate from a button). |
| `onCommit` | `(value: string \| null, event: SyntheticEvent<HTMLInputElement> \| SyntheticEvent<HTMLButtonElement>) => void` | Reports committed values (blur after change, `Enter` submission, clearing, or an approved deferred draft). |
| `onInput` | `(event: FormEvent<HTMLInputElement>) => void` | Follows native input events on the field. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the native input gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement>) => void` | Fires when the native input loses focus. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Fires on keydown inside the native input. |
| `onPressEnter` | `(event: KeyboardEvent<HTMLInputElement>) => void` | Dedicated notification when `Enter` is pressed. |
| `onClear` | `(event: SyntheticEvent<HTMLButtonElement>) => void` | Reports the clear action. In direct mode, the clear is cancelled if `onClear` or `emptyValue` synchronously replaces the value, disables the input, makes it read-only, or unmounts it. |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | Observes clicks on the outer wrapper, including events bubbling from interactive inner controls. |
| `onOpenChange` | `(open: boolean) => void` | Fires when deferred editor visibility requests a change. |

### Input Instance Methods

`ref` (`InputInstance`, `HTMLInputElement`) exposes the native `<input>` element. `instanceRef` (`InputHandle`, which also carries read-only `inputRef`) exposes the methods below, including when a deferred editor is collapsed.

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `(options?: FocusOptions) => void` | Focuses the input (requesting the deferred editor to open first if collapsed). |
| `blur` | `() => void` | Blurs the active input. |
| `select` | `() => void` | Selects all text in the input (requesting the deferred editor to open first if collapsed). |

### InputPassword Props

`Input.Password` and `InputPassword` accept all `Input` props (except `type`, which the password component manages) and `ref`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `visibility` | `boolean` | - | Controlled password visibility; update `visibility` from the visibility callbacks in controlled mode. |
| `defaultVisibility` | `boolean` | `false` | Initial uncontrolled password visibility. |
| `visibilityToggle` | `boolean` | `true` | Shows or hides the visibility toggle button; the toggle button follows native disabled `fieldset` rules, including the first `legend` exception. |

### InputPassword Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onVisibilityChange` | `(visible: boolean) => void` | Reports requested visibility changes first when the toggle button is clicked. |
| `onVisibilityUpdate` | `(visible: boolean) => void` | Reports requested visibility changes immediately after `onVisibilityChange`. |

### InputPassword Ref

`ref` (`InputPasswordInstance`, `HTMLInputElement`) exposes the underlying native password `<input>` element.

### InputGroup Props

`Input.Group` and `InputGroup` group adjacent controls (`role="group"` by default) and supply defaults that child controls may override.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Default size inherited by child controls. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | - | Default visual variant inherited by child controls. |
| `disabled` | `boolean` | - | Default disabled state inherited by child controls. |
| `readOnly` | `boolean` | - | Default read-only state inherited by child controls. |
| `hint` | `boolean` | - | Default floating hint setting inherited by child controls. |

### InputGroup Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Grouped input controls, buttons, or `InputGroupLabel` elements. |

### InputGroup Ref

`ref` (`InputGroupInstance`, `HTMLDivElement`) points to the group root `div` element.

### InputGroupLabel Render Props

`Input.GroupLabel` and `InputGroupLabel` render group label content and pass through native `span` attributes; use a native `<label>` or ARIA association when the content names an actual input field.

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Label text or adornment rendered inside the group label `span`. |

### InputGroupLabel Ref

`ref` (`InputGroupLabelInstance`, `HTMLSpanElement`) points to the group label `span` element.

### CSS Variables

| Variable | Default / Description |
| --- | --- |
| `--c-input-caret-color` | Overrides the caret color for `Input`; defaults to `var(--c-field-caret-color)` (which defaults to `currentColor`). |
