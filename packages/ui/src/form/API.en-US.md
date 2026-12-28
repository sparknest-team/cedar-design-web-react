## API

Import `Form`, `FormItem`, custom field hooks, and form types from `@cedar-design/ui-react/form`. Import `@cedar-design/ui-react/form/style` for styles.

### Form Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `model` | Record holding current field values bound to form inputs. | `Record<string, unknown>` | `{}` |
| `rules` | Field validation rules keyed by field path; item-level `rules` take precedence for that item. | `FormRules` | - |
| `layout` | Form layout arrangement. | `'horizontal' \| 'vertical' \| 'inline'` | `'horizontal'` |
| `size` | Default control size inherited by descendant fields. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `itemDivider` | Renders dividers between form items. | `boolean` | `false` |
| `labelAlign` | Label alignment across form items. | `'start' \| 'end'` | `'end'` |
| `contentAlign` | Control content alignment across form items. | `'start' \| 'center' \| 'end'` | `'start'` |
| `autoLabelWidth` | In `'horizontal'` layout, automatically tracks the widest visible measured label. | `boolean` | `false` |
| `labelColProps` | Responsive `Col` props for labels; individual `FormItem`s can override it. | `FormColProps` | `{ span: 5, offset: 0 }` |
| `wrapperColProps` | Responsive `Col` props for control wrappers; individual `FormItem`s can override it. | `FormColProps` | `{ span: 19, offset: 0 }` |
| `labelColStyle` | Inline style for label columns; overridable per `FormItem`. | `CSSProperties` | - |
| `wrapperColStyle` | Inline style for control wrapper columns; overridable per `FormItem`. | `CSSProperties` | - |
| `labelColFlex` | Fixed or flex width for label columns; overridable per `FormItem`. | `string \| number` | - |
| `disabled` | Inherited disabled state (independent of `readOnly` and `readPretty`; overridable per item or field). | `boolean` | - |
| `readOnly` | Inherited read-only state (overridable per item or field). | `boolean` | - |
| `readPretty` | Inherited read-pretty presentation (overridable per item or field). | `boolean` | - |
| `editMode` | Sets direct editing, click-to-edit, or double-click-to-edit for descendant fields. | `'direct' \| 'click' \| 'dblclick'` | - |
| `emptyValues` | Configured empty markers used for display fallbacks and built-in `required` validation. | `readonly unknown[]` | - |
| `emptyText` | Default fallback text rendered for empty values in `readPretty` presentation. | `string` | - |
| `scrollToError` | Scrolls to reveal the first (`'start'`) or last (`'end'`) invalid field in DOM order upon failed submission. | `'start' \| 'end'` | - |
| `scrollToErrorOffsetY` | Top space reserved above a revealed error field in pixels or as a CSS length. | `number \| string` | `0` |

### Form Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | `Form.Item` (`FormItem`) elements and form layout content. |

### Form Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onModelChange` | `(model: Record<string, unknown>) => void` | Emits the updated model after a programmatic reset, field patch, or field write; apply this model back to controlled state. |
| `onSubmit` | `(result: { values: Record<string, unknown>; errors: FormValidateErrors }, event: FormEvent<HTMLFormElement>) => void` | Receives the validated submission result. Only the current submission delivers callbacks, using handlers from the latest committed `Form` render; an open field draft produces an `editing` error. If `onSubmitSuccess` or `onSubmitFailed` submits again, `onSubmit` reports the newer submission once it finishes. Async persistence inside callbacks is managed by application code. |
| `onSubmitSuccess` | `(values: Record<string, unknown>, event: FormEvent<HTMLFormElement>) => void` | Fires with validated values when submission passes with no open drafts. |
| `onSubmitFailed` | `(result: { values: Record<string, unknown>; errors: Record<string, FormSubmitError> }, event: FormEvent<HTMLFormElement>) => void` | Fires when submission validation fails or an open field editor draft blocks submission. |
| `onReset` | `(event: FormEvent<HTMLFormElement>) => void` | Fires after a native reset button restores mounted field baselines. |

### Form Methods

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

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `field` | Field name, dotted path, or array path (such as `'rows[0].name'`). Rebinding `field` updates field registration and cancels any open editor on the item. | `string` | `""` |
| `htmlFor` | Pairs with a control’s native `id` to target it explicitly; otherwise auto-associates single controls or names multi-control groups. | `string` | - |
| `labelComponent` | HTML tag name used to render the label element. | `string` | `'label'` |
| `hideLabel` | Hides the label column visually. | `boolean` | `false` |
| `tooltip` | Focusable info tooltip text displayed next to the label. | `string` | - |
| `showColon` | Appends colon punctuation after the label text. | `boolean` | `false` |
| `noStyle` | Renders without item row chrome so a nested field can register inside another `Form.Item`. | `boolean` | `false` |
| `rowProps` | Props forwarded to the item’s outer `Row`. | `RowProps` | - |
| `rowClass` | Additional class names on the item row container. | `PopupClassValue` | - |
| `contentClass` | Additional class names on the control content container. | `PopupClassValue` | - |
| `contentFlex` | Uses flex layout for controls inside the item content wrapper. | `boolean` | `true` |
| `required` | Enables built-in required validation and displays the required asterisk. | `boolean` | `false` |
| `hideAsterisk` | Hides the visual required asterisk marker. | `boolean` | `false` |
| `asteriskPosition` | Places the required asterisk at the `'start'` or `'end'` of the label. | `'start' \| 'end'` | `'start'` |
| `rules` | Item-level validation rules; take precedence over `Form` `rules` for this item. | `FormRule \| FormRule[]` | - |
| `validateTrigger` | Validation trigger(s) from `'change'`, `'input'`, `'focus'`, `'blur'`, or `'clear'`; pass `[]` to run only on manual validation and form submission. | `FormValidateTrigger \| readonly FormValidateTrigger[]` | `'change'` |
| `validateStatus` | Overrides the displayed validation status. | `'success' \| 'warning' \| 'danger' \| 'validating'` | - |
| `feedback` | Enables status feedback indicators on supporting fields. | `boolean` | `false` |

### FormItem Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Field control(s) wrapped by the form item. |
| `label` | `ReactNode` | Visible label text or React node; can also name a multi-control group. |
| `help` | `ReactNode` | Help text or React node; visible validation errors take precedence over `help`. |
| `extra` | `ReactNode` | Auxiliary content rendered persistently below the control. |

### FormItem Methods

`ref` (`FormItemInstance`, `HTMLDivElement | null`) points to the item's root `div` element (or `null` when `noStyle` is `true`).

### Form Hooks

Runtime prop definitions are also exported as `formProps` and `formItemProps`.

| Method | Signature | Description |
| --- | --- | --- |
| `useFormItem` | `(options?: FormItemControlOptions) => ReturnType<typeof useFormItem>` | Reads inherited field state (`mergedSize`, `mergedDisabled`, `mergedReadonly`, `mergedStatus`, `feedback`) and returns `eventHandlers` forwarding validation triggers from a custom control. |
| `useFormErrorDescription` | `() => { id?: string; text?: string; describe: (ariaDescribedBy?: unknown) => string \| undefined }` | Associates visible form errors or explicit `help` content with a custom control’s `aria-describedby` attribute. |
| `Form.setPropsDefaults` | `(defaults: Partial<FormProps>) => void` | Sets library-instance default props for `Form`. |
| `FormItem.setPropsDefaults` | `(defaults: Partial<FormItemProps>) => void` | Sets library-instance default props for `FormItem` (`Form.Item.setPropsDefaults`). |

## Types

```ts
import {
  mapFormValidateStatusToSemanticStatus,
  FormItem,
  Form,
  useFormErrorDescription,
  useFormItem,
  type FormBeforeFieldCommit,
  type FormColProps,
  type FormContentAlign,
  type FormEditingError,
  type FormEmits,
  type FormFieldData,
  type FormFieldEditMode,
  type FormFieldRule,
  type FormInstance,
  type FormItemAsteriskPosition,
  type FormItemControlOptions,
  type FormItemEventHandler,
  type FormItemInstance,
  type FormItemProps,
  type FormItemSlots,
  type FormItemValidateStatus,
  type FormLabelAlign,
  type FormLabelFlex,
  type FormLayout,
  type FormLayoutProps,
  type FormProps,
  type FormRule,
  type FormRules,
  type FormScrollOptions,
  type FormSlots,
  type FormSubmitError,
  type FormValidatedError,
  type FormValidateErrors,
  type FormValidateStatus,
  type FormValidateTrigger,
} from '@cedar-design/ui-react'
```

```ts
export type FormItemAsteriskPosition = "start" | "end"
export type FormItemValidateStatus = "success" | "warning" | "danger" | "validating"
export type FormSubmitError = FormValidatedError | FormEditingError
export type FormValidateStatus = FormItemValidateStatus
export type FormLayout = "horizontal" | "vertical" | "inline"
export type FormItemInstance = HTMLDivElement
export type FormFieldEditMode = NonNullable<FormProps["editMode"]>
export type FormBeforeFieldCommit = CommitGuard<unknown>
export type FormLabelAlign = "start" | "end"
export type FormContentAlign = "start" | "center" | "end"
export type FormColProps = ColProps
export type FormLabelFlex = string | number
export type FormRule = FormFieldRule
export type FormRules = Record<string, FormRule | FormRule[]>
```

## Usage notes and edge cases

- When a validator throws or its `Promise` rejects, automatic validation triggered by events such as blur or form submission reports the exception through the owning window's `reportError` (falling back to the console), after which validation feedback settles and the form can be retried. Callers of imperative `validate()` and `validateField()` handle the returned `Promise` rejection themselves.
- If a nested model value or a field validation rule changes while validation is running (including an in-place rule mutation applied on a React render), the stale result cannot update field feedback or deliver submission callbacks. Opening a field editor during submit validation also invalidates that submission, even if the editor closes before validation completes.
- Submission and reset are handled by the native `form` that receives the event. A separate form rendered through a React portal inside a dialog handles its own events, and external buttons can target a form using the native `form` attribute.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                            | Default / condition                                                                                                      | Affected styles                                                     |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------- |
| `--c-form-error-text-font-size`                     | `var(--c-sys-font-size-xs)`                                                                                              | `font-size`                                                         |
| `--c-form-extra-margin-bottom`                      | `var(--c-sys-space-2)`                                                                                                   | `margin-bottom`                                                     |
| `--c-form-extra-margin-top`                         | `var(--c-sys-space-2)`                                                                                                   | `margin-top`                                                        |
| `--c-form-extra-text-color`                         | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                             |
| `--c-form-extra-text-font-size`                     | `var(--c-sys-font-size-xs)`                                                                                              | `font-size`                                                         |
| `--c-form-feedback-icon-font-size`                  | `14px`                                                                                                                   | `font-size`                                                         |
| `--c-form-feedback-icon-right`                      | `9px`                                                                                                                    | `inset-inline-end`                                                  |
| `--c-form-feedback-loading-font-size`               | `12px`                                                                                                                   | `font-size`                                                         |
| `--c-form-has-feedback-control-padding-right`       | `28px`                                                                                                                   | `padding-inline-end`                                                |
| `--c-form-inline-item-margin-bottom`                | `var(--c-sys-space-4)`                                                                                                   | `margin-bottom`                                                     |
| `--c-form-inline-item-margin-right`                 | `var(--c-sys-space-8)`                                                                                                   | `margin-inline-end`                                                 |
| `--c-form-label-margin-right`                       | `var(--c-sys-space-6)`                                                                                                   | `padding-inline-end`                                                |
| `--c-form-label-text-color`                         | `var(--c-sys-color-content-primary)`                                                                                     | `color`                                                             |
| `--c-form-line-height`                              | `var(--c-line-height)`                                                                                                   | `line-height`, `padding-top`                                        |
| `--c-form-required-symbol-color`                    | `var(--c-sys-color-content-danger)`                                                                                      | `color`                                                             |
| `--c-form-required-symbol-font-size`                | `var(--c-sys-font-size-xs)`                                                                                              | `font-size`                                                         |
| `--c-form-size-lg-height`                           | `var(--c-size-lg)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-lg-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-lg-label-font-size`                  | `var(--c-sys-font-size-md)`                                                                                              | `font-size`                                                         |
| `--c-form-size-md-height`                           | `var(--c-size-md)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-md-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-md-label-font-size`                  | `var(--c-sys-font-size-md)`                                                                                              | `font-size`                                                         |
| `--c-form-size-sm-height`                           | `var(--c-size-sm)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-sm-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-sm-label-font-size`                  | `var(--c-sys-font-size-md)`                                                                                              | `font-size`                                                         |
| `--c-form-size-xl-height`                           | `var(--c-size-xl)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-xl-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-xl-label-font-size`                  | `var(--c-sys-font-size-lg)`                                                                                              | `font-size`                                                         |
| `--c-form-size-xs-height`                           | `var(--c-size-xs)`                                                                                                       | `line-height`, `min-height`                                         |
| `--c-form-size-xs-item-margin-bottom`               | `var(--c-sys-space-6)`                                                                                                   | `line-height`, `margin-bottom`, `min-height`, `padding-block-start` |
| `--c-form-size-xs-label-font-size`                  | `var(--c-sys-font-size-xs)`                                                                                              | `font-size`                                                         |
| `--c-form-status-danger-background-color`           | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | Component styling                                                   |
| `--c-form-status-danger-border-color`               | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-danger-background-color-focus`     | `var(--c-sys-color-surface-default)`                                                                                                    | Component styling                                                   |
| `--c-form-status-danger-border-color-focus`         | `var(--c-sys-color-content-danger)`                                                                                      | Component styling                                                   |
| `--c-form-status-danger-focus-shadow-color`         | `var(--c-color-danger-light-2)`                                                                                          | Component styling                                                   |
| `--c-form-status-danger-focus-shadow-size`          | `var(--c-shadow-distance-none)`                                                                                          | Component styling                                                   |
| `--c-form-status-danger-background-color-hover`     | `var(--c-color-danger-light-2)`                                                                                          | Component styling                                                   |
| `--c-form-status-danger-border-color-hover`         | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-danger-tip-icon-color`             | `var(--c-sys-color-content-danger)`                                                                                      | `color`                                                             |
| `--c-form-status-danger-tip-text-color`             | `var(--c-sys-color-content-danger)`                                                                                      | `color`                                                             |
| `--c-form-status-success-background-color`          | `var(--c-sys-color-fill-subtle)`                                                                                                  | Component styling                                                   |
| `--c-form-status-success-border-color`              | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-success-background-color-focus`    | `var(--c-sys-color-surface-default)`                                                                                                    | Component styling                                                   |
| `--c-form-status-success-border-color-focus`        | `var(--c-sys-color-content-success)`                                                                                     | Component styling                                                   |
| `--c-form-status-success-focus-shadow-color`        | `var(--c-color-success-light-2)`                                                                                         | Component styling                                                   |
| `--c-form-status-success-focus-shadow-size`         | `var(--c-shadow-distance-none)`                                                                                          | Component styling                                                   |
| `--c-form-status-success-background-color-hover`    | `var(--c-sys-color-fill-default)`                                                                                                  | Component styling                                                   |
| `--c-form-status-success-border-color-hover`        | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-success-tip-icon-color`            | `var(--c-sys-color-content-success)`                                                                                     | `color`                                                             |
| `--c-form-status-success-tip-text-color`            | `var(--c-sys-color-content-success)`                                                                                     | `color`                                                             |
| `--c-form-status-validating-background-color`       | `var(--c-sys-color-fill-subtle)`                                                                                                  | Component styling                                                   |
| `--c-form-status-validating-border-color`           | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-validating-background-color-focus` | `var(--c-sys-color-surface-default)`                                                                                                    | Component styling                                                   |
| `--c-form-status-validating-border-color-focus`     | `var(--c-sys-color-action-primary)`                                                                                      | Component styling                                                   |
| `--c-form-status-validating-focus-shadow-color`     | `var(--c-color-primary-light-2)`                                                                                         | Component styling                                                   |
| `--c-form-status-validating-focus-shadow-size`      | `var(--c-shadow-distance-none)`                                                                                          | Component styling                                                   |
| `--c-form-status-validating-background-color-hover` | `var(--c-sys-color-fill-default)`                                                                                                  | Component styling                                                   |
| `--c-form-status-validating-border-color-hover`     | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-validating-tip-icon-color`         | `var(--c-sys-color-content-brand)`                                                                                       | `color`                                                             |
| `--c-form-status-validating-tip-text-color`         | `var(--c-sys-color-content-brand)`                                                                                       | `color`                                                             |
| `--c-form-status-warning-background-color`          | `var(--c-color-warning-light-1)`                                                                                         | Component styling                                                   |
| `--c-form-status-warning-border-color`              | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-warning-background-color-focus`    | `var(--c-sys-color-surface-default)`                                                                                                    | Component styling                                                   |
| `--c-form-status-warning-border-color-focus`        | `var(--c-sys-color-content-warning)`                                                                                     | Component styling                                                   |
| `--c-form-status-warning-focus-shadow-color`        | `var(--c-color-warning-light-2)`                                                                                         | Component styling                                                   |
| `--c-form-status-warning-focus-shadow-size`         | `var(--c-shadow-distance-none)`                                                                                          | Component styling                                                   |
| `--c-form-status-warning-background-color-hover`    | `var(--c-color-warning-light-2)`                                                                                         | Component styling                                                   |
| `--c-form-status-warning-border-color-hover`        | `transparent`                                                                                                            | Component styling                                                   |
| `--c-form-status-warning-tip-icon-color`            | `var(--c-sys-color-content-warning)`                                                                                     | `color`                                                             |
| `--c-form-status-warning-tip-text-color`            | `var(--c-sys-color-content-warning)`                                                                                     | `color`                                                             |
| `--c-form-tooltip-margin-left`                      | `var(--c-sys-space-2)`                                                                                                   | `padding-inline-start`                                              |
| `--c-form-tooltip-text-color`                       | `var(--c-sys-color-content-secondary)`                                                                                   | `color`                                                             |
| `--c-form-transition-duration-3`                    | `var(--c-sys-motion-duration-slow)`                                                                                      | `transition`                                                        |
| `--c-form-transition-duration-5`                    | `var(--c-transition-duration-5)`                                                                                         | `animation`                                                         |
| `--c-form-transition-timing-function-linear`        | `var(--c-transition-timing-function-linear)`                                                                             | `animation`, `transition`                                           |
| `--c-form-vertical-label-margin-bottom`             | `var(--c-sys-space-4)`                                                                                                   | `margin-bottom`, `padding-top`                                      |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-form-error-text-font-size: var(--c-sys-font-size-xs);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
