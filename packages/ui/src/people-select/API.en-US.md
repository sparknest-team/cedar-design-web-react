## API

Import `PeopleSelect`, `PeopleSelectProps`, and `PeopleSelectInstance` from `@cedar-design/ui-react/people-select`. The stylesheet is `@cedar-design/ui-react/people-select/style`. `PeopleSelectProps` inherits general field presentation, interaction props, and callbacks from `SelectProps` (excluding `fieldNames` and `creatable`).

### PeopleSelect Props

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled person identifier (string for single selection, string array for multiple selection). In controlled mode, the supplied `value` determines the selection. | `string \| string[] \| null` | `-` |
| `defaultValue` | Initial uncontrolled selection. Consecutive choices accumulate in uncontrolled mode. | `string \| string[] \| null` | Single `''`; Multiple `[]` |
| `multiple` | Enables multiple person selection. | `boolean` | `false` |
| `options` | Array of people records or an async loader receiving `(query, { signal })`. | `readonly PeopleSelectOption[] \| PeopleSelectOptionsLoader` | `-` |
| `filterable` | Enables search input filtering. | `boolean` | `true` |
| `filterOption` | Configures local matching; remote loaders filter their own results by default. | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | `-` |
| `caseSensitive` | Whether built-in local matching is case-sensitive. | `boolean` | `false` |
| `searchFields` | Fields matched during local search. | `readonly ('label' \| 'value')[]` | `['label']` |
| `searchDelay` | Debounce delay in milliseconds for search notifications and loader calls (finite nonnegative number). | `number` | `500` |
| `fallbackOption` | Configures how a selected ID is displayed when missing from the directory; accepts a boolean or a callback returning a fallback `PeopleSelectOption`. | `boolean \| ((value: string) => PeopleSelectOption)` | `true` |
| `label` | Fallback display label for a single selected ID not yet present in the directory. | `string` | `''` |
| `defaultText` | Default fallback text when a selected ID is missing from the directory and `fallbackOption` is disabled. | `string` | `'-'` |
| `clearable` | Whether the selection can be cleared. | `boolean` | `false` |
| `emptyValue` | Value or factory result emitted when clearing the field. | `PeopleSelectValue \| (() => PeopleSelectValue)` | `-` |
| `emptyValues` | Values treated as empty/unselected; inherits from form context or defaults to `[undefined, null, '']`. | `readonly unknown[]` | `-` |

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `editMode` | Direct or deferred popup editing mode; inherits from form context when omitted. | `'direct' \| 'click' \| 'dblclick'` | `-` |
| `needConfirm` | Whether deferred popup editing requires explicit confirmation before committing. | `boolean` | `-` |
| `beforeCommit` | Deferred edit guard receiving `({ value, previousValue }, done, context)`. May return a boolean or Promise, or call `done`; use `context.signal` to cancel async work. | `FormBeforeFieldCommit` | `-` |
| `open` | Controlled open state of the dropdown menu or popup editor. | `boolean` | `-` |
| `defaultOpen` | Initial uncontrolled open state. | `boolean` | `false` |
| `popupContainer` | Mount target for the dropdown or popup editor. | `PopupContainer` | `-` |
| `disabled` | Disables interaction. A disabled native `fieldset` cancels interactive directory searches, while calling `refresh()` can still update selected labels while disabled. | `boolean` | `-` |
| `size` | Field size; inherits `InputGroup` or form size when omitted. | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | Makes the field read-only. | `boolean` | `-` |
| `readPretty` | Renders the read-only presentation; inherits from form context when omitted. | `boolean` | `-` |
| `emptyText` | Placeholder text in read or label mode when empty (falls back to `'-'`). | `string` | `-` |
| `isLabel` | Uses label-only presentation without rendering the field wrapper. | `boolean` | `false` |
| `showAvatar` | Whether to display person avatars. | `boolean` | `true` |
| `showPhone` | Whether to show the phone call action button. | `boolean` | `false` |
| `showChat` | Whether to show the chat action button. | `boolean` | `false` |
| `call` | Application callback invoked for the phone action. | `(person: PeopleSelectOption) => void \| Promise<unknown>` | `-` |
| `chat` | Application callback invoked for the chat action. | `(person: PeopleSelectOption) => void \| Promise<unknown>` | `-` |

### PeopleSelect Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(person: PeopleSelectOption) => ReactNode` | Customizes candidate option rows in the dropdown list. |
| `renderLabel` | `(person: PeopleSelectOption) => ReactNode` | Customizes selected person labels in the field. |
| `renderRead` | `(scope: PeopleSelectReadSlotProps) => ReactNode` | Customizes content in `readPretty` and `isLabel` modes; receives `{ value, person, people, text }`. |
| `renderActions` | `(scope: PeopleSelectActionSlotProps) => ReactNode` | Customizes contact actions for a person; receives `{ person, disabled }`. |
| `children` | `ReactNode` | Optional declarative `Select.Option` elements supplementing the static people catalog. |

### PeopleSelect Events

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: PeopleSelectValue) => void` | Receives the updated value when a selection is committed. |
| `onChange` | `(value: PeopleSelectValue) => void` | Receives the updated value when a selection is committed. |
| `onOpenChange` | `(open: boolean) => void` | Called when menu or popup editor visibility changes. |
| `onSearch` | `(query: string) => void` | Called when a directory search is triggered. |
| `onLoadError` | `(error: unknown, source: 'options') => void` | Called when loading people fails; the second argument is `'options'`. |
| `onActionError` | `(error: unknown, action: 'call' \| 'chat') => void` | Called when `call` or `chat` throws or rejects, receiving the error and action type. |

### PeopleSelect Methods

Access `PeopleSelectInstance` via `ref` to call the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the field. |
| `blur` | `() => void` | Removes focus from the field. |
| `refresh` | `() => Promise<void>` | Cancels pending searches and reloads the directory with an empty query. Can still be called while disabled (including inside a disabled `fieldset`) to update selected labels. |

## Types

```ts
import {
  PeopleSelect,
  type PeopleSelectAction,
  type PeopleSelectActionSlotProps,
  type PeopleSelectEmits,
  type PeopleSelectExpose,
  type PeopleSelectFallbackOption,
  type PeopleSelectInstance,
  type PeopleSelectOption,
  type PeopleSelectOptionsLoader,
  type PeopleSelectProps,
  type PeopleSelectReadSlotProps,
  type PeopleSelectRenderActions,
  type PeopleSelectSlots,
  type PeopleSelectValue,
} from '@cedar-design/ui-react'
```

```ts
export type PeopleSelectValue = string | string[] | null
export type PeopleSelectOptionsLoader = OptionsLoader<PeopleSelectOption>
export type PeopleSelectAction = (person: PeopleSelectOption) => void | Promise<unknown>
export type PeopleSelectFallbackOption = boolean | ((value: string) => PeopleSelectOption)
export type PeopleSelectRenderActions = (scope: PeopleSelectActionSlotProps) => ReactNode
```

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                 | Default / condition | Affected styles   |
| ---------------------------------------- | ------------------- | ----------------- |
| `--c-people-select-avatar-border-radius` | `50%`               | `border-radius`   |
| `--c-people-select-avatar-size`          | `24px`              | `height`, `width` |
| `--c-people-select-content-gap`          | `8px`               | `gap`             |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-people-select-avatar-size: 24px;
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
