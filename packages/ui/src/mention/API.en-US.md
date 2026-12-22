## API

Import `Mention`, `MentionProps`, and `MentionInstance` from `@cedar-design/ui-react/mention`. The stylesheet is `@cedar-design/ui-react/mention/style`.

Disabling an enclosing native `fieldset` dismisses suggestions and cancels queued or running candidate requests in both direct and deferred editing; entered text remains available in direct editing, calling `refresh()` while disabled skips the request, and controls inside the first `legend` remain interactive.

### Mention Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled full mention text string or cleared value. | `string \| null` | - |
| `defaultValue` | Initial uncontrolled mention text. | `string` | `""` |
| `type` | Selects a single-line input or multiline textarea control. | `'input' \| 'textarea'` | `'input'` |
| `prefix` | One or more trigger prefixes that start a mention query. | `string \| string[]` | `'@'` |
| `split` | Separator character surrounding plain-text mentions. | `string` | `' '` |
| `atomic` | Inserts, highlights, and edits mentions as atomic entity tokens. | `boolean` | `false` |
| `fallbackOption` | Supplies a fallback display label by token ID when an atomic mention's label is absent from `options`. | `(value: MentionTokenValue) => { label?: string } \| null \| undefined` | - |
| `options` | Local candidate array or async loader receiving `(query, { signal })`. | `MentionOptions` (`readonly SelectOption[] \| OptionsLoader<SelectOption>`) | - |
| `searchDelay` | Debounce delay in milliseconds before search queries run (finite non-negative number). | `number` | `0` |
| `minSearchLength` | Minimum query length before suggestions trigger (non-negative integer). | `number` | `0` |
| `autoCommitSingle` | Automatically inserts a single enabled result while the caret remains at the active query. | `boolean` | `false` |
| `editMode` | Editing mode; in the popup editor, suggestions appear below the field and the draft can be confirmed while the list is open. After cancelling, queued text edits cannot update the draft or start a search, and queued keyboard or pointer actions cannot select a candidate. | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | Controlled open state of the deferred popup editor. | `boolean` | - |
| `defaultOpen` | Initial uncontrolled open state of the deferred popup editor. | `boolean` | `false` |
| `openTriggerTarget` | Pointer target that opens the deferred editor. | `'field' \| 'icon'` | `'field'` |
| `popupContainer` | Mount target for suggestions or the deferred editor (`false` renders inline). | `PopupContainer` | - |
| `beforeCommit` | Deferred edit guard returning a boolean or `Promise`, or calling `done`; use `context.signal` to cancel async work. | `CommitGuard<string \| null>` | - |
| `readPretty` | Enables read-pretty presentation. | `boolean` | - |
| `emptyText` | Fallback text displayed for empty values in `readPretty` mode. | `string` | - |
| `emptyValues` | Values treated as empty. | `readonly unknown[]` | - |
| `clearable` | Enables the clear button. | `boolean` | `false` |
| `emptyValue` | Value written when clearing the field. | `string \| null \| (() => string \| null)` | - |
| `disabled` | Disables the field; inherits form state when omitted. | `boolean` | - |
| `size` | Field size; inherits `InputGroup` or form size when omitted. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Makes the field read-only; inherits form state when omitted. | `boolean` | - |
| `loading` | Displays loading state on the field. | `boolean` | `false` |
| `placeholder` | Input placeholder text. | `string` | - |
| `aria-label` | Accessible label for the field. | `string` | - |

### Mention Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(info: OptionInfo) => ReactNode` | Customizes the rendering of each candidate option row. |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Custom `readPretty` renderer receiving `{ value, text }`. |
| `leading` | `ReactNode` | Leading adornment node inside the field. |
| `suffix` | `ReactNode` | Trailing adornment node inside the field. |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Custom clear button renderer. |

### Mention Events

`Escape` dismisses open suggestions while preserving entered text, and keyboard or pointer actions can only commit a suggestion belonging to the current query.

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Receives the updated mention text string or cleared value. |
| `onChange` | `(value: string \| null) => void` | Receives the updated mention text string or cleared value alongside `onValueChange`. |
| `onSearch` | `(text: string, prefix: string) => void` | Fires when a mention query triggers, receiving the query string and matched prefix. |
| `onSelect` | `(value: OptionInfo['value']) => void` | Fires after a candidate is inserted, receiving the selected option value. |
| `onKeyDown` | `(event: KeyboardEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fires on keydown. When `Enter` updates suggestions synchronously, it uses the latest record for the original candidate; if that candidate is removed or the update would select a different candidate, press `Enter` again to select from the updated list. During IME composition, `Enter` keeps its native composition behavior. |
| `onLoadError` | `(error: unknown) => void` | Handles errors from an async `options` loader; errors thrown or returned as a rejected promise by `onLoadError` itself are reported separately without blocking future retries. |
| `onClear` | `(event: Event) => void` | Fires when the clear button resets the field. |
| `onOpenChange` | `(open: boolean) => void` | Fires when deferred popup editor visibility changes. |
| `onFocus` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fires when the control gains focus. |
| `onBlur` | `(event: FocusEvent<HTMLInputElement \| HTMLTextAreaElement>) => void` | Fires when the control loses focus. |

### Mention Methods

Access imperative controls via `ref` (`MentionInstance` / `MentionExpose`).

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the mention input or textarea. |
| `blur` | `() => void` | Blurs the mention input or textarea. |
| `refresh` | `() => Promise<void>` | Retries loading the most recent query (including after suggestions have closed; skipped while disabled). |

## Types

```ts
import {
  Mention,
  type MentionEmits,
  type MentionExpose,
  type MentionInstance,
  type MentionOptions,
  type MentionProps,
  type MentionSlots,
  type MentionTokenValue,
} from '@cedar-design/ui-react'
```

```ts
export type MentionOptions = readonly SelectOption[] | OptionsLoader<SelectOption>
```

## CSS Variables

Mention uses the typography and spacing of Input or Textarea. Override the CSS variables of the input in use.

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                  | Default / condition                | Affected styles |
| ------------------------- | ---------------------------------- | --------------- |
| `--c-mention-token-color` | `var(--c-sys-color-content-brand)` | `color`         |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-mention-token-color: var(--c-sys-color-content-brand);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
