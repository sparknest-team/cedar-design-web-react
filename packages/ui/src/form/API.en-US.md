## Form API

Import `Form`, `FormItem`, custom field hooks, and form types from `@cedar-design/ui-react/form`. Import `@cedar-design/ui-react/form/style` for styles.

### Form Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `model` | `Record<string, unknown>` | `{}` | Record holding current field values bound to form inputs. |
| `rules` | `FormRules` | - | Field validation rules keyed by field path; item-level `rules` take precedence for that item. |
| `layout` | `'horizontal' \| 'vertical' \| 'inline'` | `'horizontal'` | Form layout arrangement. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | Default control size inherited by descendant fields. |
| `itemDivider` | `boolean` | `false` | Renders dividers between form items. |
| `labelAlign` | `'start' \| 'end'` | `'end'` | Label alignment across form items. |
| `contentAlign` | `'start' \| 'center' \| 'end'` | `'start'` | Control content alignment across form items. |
| `autoLabelWidth` | `boolean` | `false` | In `'horizontal'` layout, automatically tracks the widest visible measured label. |
| `labelColProps` | `FormColProps` | `{ span: 5, offset: 0 }` | Responsive `Col` props for labels; individual `FormItem`s can override it. |
| `wrapperColProps` | `FormColProps` | `{ span: 19, offset: 0 }` | Responsive `Col` props for control wrappers; individual `FormItem`s can override it. |
| `labelColStyle` | `CSSProperties` | - | Inline style for label columns; overridable per `FormItem`. |
| `wrapperColStyle` | `CSSProperties` | - | Inline style for control wrapper columns; overridable per `FormItem`. |
| `labelColFlex` | `string \| number` | - | Fixed or flex width for label columns; overridable per `FormItem`. |
| `disabled` | `boolean` | - | Inherited disabled state (independent of `readOnly` and `readPretty`; overridable per item or field). |
| `readOnly` | `boolean` | - | Inherited read-only state (overridable per item or field). |
| `readPretty` | `boolean` | - | Inherited read-pretty presentation (overridable per item or field). |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | - | Sets direct editing, click-to-edit, or double-click-to-edit for descendant fields. |
| `emptyValues` | `readonly unknown[]` | - | Configured empty markers used for display fallbacks and built-in `required` validation. |
| `emptyText` | `string` | - | Default fallback text rendered for empty values in `readPretty` presentation. |
| `scrollToError` | `'start' \| 'end'` | - | Scrolls to reveal the first (`'start'`) or last (`'end'`) invalid field in DOM order upon failed submission. |
| `scrollToErrorOffsetY` | `number \| string` | `0` | Top space reserved above a revealed error field in pixels or as a CSS length. |

### Form Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Form.Item` (`FormItem`) elements and form layout content. |

### Form Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelChange` | `(model: Record<string, unknown>) => void` | Emits the updated model after a programmatic reset, field patch, or field write; apply this model back to controlled state. |
| `onSubmit` | `(result: { values: Record<string, unknown>; errors: FormValidateErrors }, event: FormEvent<HTMLFormElement>) => void` | Receives the validated submission result. Only the current submission delivers callbacks, using handlers from the latest committed `Form` render; an open field draft produces an `editing` error. If `onSubmitSuccess` or `onSubmitFailed` submits again, `onSubmit` reports the newer submission once it finishes. Async persistence inside callbacks is managed by application code. |
| `onSubmitSuccess` | `(values: Record<string, unknown>, event: FormEvent<HTMLFormElement>) => void` | Fires with validated values when submission passes with no open drafts. |
| `onSubmitFailed` | `(result: { values: Record<string, unknown>; errors: Record<string, FormSubmitError> }, event: FormEvent<HTMLFormElement>) => void` | Fires when submission validation fails or an open field editor draft blocks submission. |
| `onReset` | `(event: FormEvent<HTMLFormElement>) => void` | Fires after a native reset button restores mounted field baselines. |

### Form Instance Methods

Access both the native `HTMLFormElement` and the imperative commands below through `ref` (`FormInstance`).

| Method | Signature | Description |
| --- | --- | --- |
| `validate` | `(callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | Validates all registered fields; resolves to `undefined` when valid or to a keyed error record on failure. |
| `validateField` | `(fields: string \| string[], callback?: (errors: FormValidateErrors) => void) => Promise<FormValidateErrors>` | Validates one or more field paths; resolves to `undefined` when valid or to a keyed error record on failure. |
| `clearValidate` | `(fields?: string \| string[]) => void` | Clears validation feedback and invalidates pending validation results for the selected fields (or all fields when omitted). |
| `resetFields` | `(fields?: string \| string[]) => void` | Restores each selected field’s captured initial baseline value and cancels any open draft; a reused item remembers separate initial values per field path. |
| `setFields` | `(patches: Record<string, FormFieldData>) => void` | Applies `FormFieldData` patches (`{ value?, status?, message? }`) to update model values, feedback status, or server messages. |
| `scrollToField` | `(field: string, options?: FormScrollOptions) => void` | Scrolls to reveal `field` within the form, accepting optional `FormScrollOptions` for alignment and scroll behavior. |

### FormItem Props

Use `Form.Item` or `FormItem`. In addition to the props below, `FormItem` can override `layout`, `size`, `disabled`, `readOnly`, `readPretty`, `editMode`, `emptyValues`, `emptyText`, `labelAlign`, `contentAlign`, `labelColProps`, `wrapperColProps`, `labelColStyle`, `wrapperColStyle`, and `labelColFlex` locally.

A native `<label>` can focus an explicitly linked `Slider` thumb; clicking content rendered outside that label through a React portal does not activate the thumb.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `field` | `string` | `""` | Field name, dotted path, or array path (such as `'rows[0].name'`). Rebinding `field` updates field registration and cancels any open editor on the item. |
| `htmlFor` | `string` | - | Pairs with a control’s native `id` to target it explicitly; otherwise auto-associates single controls or names multi-control groups. |
| `labelComponent` | `string` | `'label'` | HTML tag name used to render the label element. |
| `hideLabel` | `boolean` | `false` | Hides the label column visually. |
| `tooltip` | `string` | - | Focusable info tooltip text displayed next to the label. |
| `showColon` | `boolean` | `false` | Appends colon punctuation after the label text. |
| `noStyle` | `boolean` | `false` | Renders without item row chrome so a nested field can register inside another `Form.Item`. |
| `rowProps` | `RowProps` | - | Props forwarded to the item’s outer `Row`. |
| `rowClass` | `PopupClassValue` | - | Additional class names on the item row container. |
| `contentClass` | `PopupClassValue` | - | Additional class names on the control content container. |
| `contentFlex` | `boolean` | `true` | Uses flex layout for controls inside the item content wrapper. |
| `required` | `boolean` | `false` | Enables built-in required validation and displays the required asterisk. |
| `hideAsterisk` | `boolean` | `false` | Hides the visual required asterisk marker. |
| `asteriskPosition` | `'start' \| 'end'` | `'start'` | Places the required asterisk at the `'start'` or `'end'` of the label. |
| `rules` | `FormRule \| FormRule[]` | - | Item-level validation rules; take precedence over `Form` `rules` for this item. |
| `validateTrigger` | `FormValidateTrigger \| readonly FormValidateTrigger[]` | `'change'` | Validation trigger(s) from `'change'`, `'input'`, `'focus'`, `'blur'`, or `'clear'`; pass `[]` to run only on manual validation and form submission. |
| `validateStatus` | `'success' \| 'warning' \| 'danger' \| 'validating'` | - | Overrides the displayed validation status. |
| `feedback` | `boolean` | `false` | Enables status feedback indicators on supporting fields. |

### FormItem Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Field control(s) wrapped by the form item. |
| `label` | `ReactNode` | Visible label text or React node; can also name a multi-control group. |
| `help` | `ReactNode` | Help text or React node; visible validation errors take precedence over `help`. |
| `extra` | `ReactNode` | Auxiliary content rendered persistently below the control. |

### FormItem Ref

`ref` (`FormItemInstance`, `HTMLDivElement | null`) points to the item's root `div` element (or `null` when `noStyle` is `true`).

### Custom Field Integration

Runtime prop definitions are also exported as `formProps` and `formItemProps`.

| Method | Signature | Description |
| --- | --- | --- |
| `useFormItem` | `(options?: FormItemControlOptions) => ReturnType<typeof useFormItem>` | Reads inherited field state (`mergedSize`, `mergedDisabled`, `mergedReadonly`, `mergedStatus`, `feedback`) and returns `eventHandlers` forwarding validation triggers from a custom control. |
| `useFormErrorDescription` | `() => { id?: string; text?: string; describe: (ariaDescribedBy?: unknown) => string \| undefined }` | Associates visible form errors or explicit `help` content with a custom control’s `aria-describedby` attribute. |
| `Form.setPropsDefaults` | `(defaults: Partial<FormProps>) => void` | Sets library-instance default props for `Form`. |
| `FormItem.setPropsDefaults` | `(defaults: Partial<FormItemProps>) => void` | Sets library-instance default props for `FormItem` (`Form.Item.setPropsDefaults`). |

### Usage notes and edge cases

- When a validator throws or its `Promise` rejects, automatic validation triggered by events such as blur or form submission reports the exception through the owning window's `reportError` (falling back to the console), after which validation feedback settles and the form can be retried. Callers of imperative `validate()` and `validateField()` handle the returned `Promise` rejection themselves.
- If a nested model value or a field validation rule changes while validation is running (including an in-place rule mutation applied on a React render), the stale result cannot update field feedback or deliver submission callbacks. Opening a field editor during submit validation also invalidates that submission, even if the editor closes before validation completes.
- Submission and reset are handled by the native `form` that receives the event. A separate form rendered through a React portal inside a dialog handles its own events, and external buttons can target a form using the native `form` attribute.
