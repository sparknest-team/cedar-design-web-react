## PeopleSelect API

Import `PeopleSelect`, `PeopleSelectProps`, and `PeopleSelectInstance` from `@cedar-design/ui-react/people-select`. The stylesheet is `@cedar-design/ui-react/people-select/style`. `PeopleSelectProps` inherits general field presentation, interaction props, and callbacks from `SelectProps` (excluding `fieldNames` and `creatable`).

### People Data and Selection

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| string[] \| null` | `-` | Controlled person identifier (string for single selection, string array for multiple selection). In controlled mode, the supplied `value` determines the selection. |
| `defaultValue` | `string \| string[] \| null` | Single `''`; Multiple `[]` | Initial uncontrolled selection. Consecutive choices accumulate in uncontrolled mode. |
| `multiple` | `boolean` | `false` | Enables multiple person selection. |
| `options` | `readonly PeopleSelectOption[] \| PeopleSelectOptionsLoader` | `-` | Array of people records or an async loader receiving `(query, { signal })`. |
| `filterable` | `boolean` | `true` | Enables search input filtering. |
| `filterOption` | `boolean \| ((query: string, option: SelectOptionData) => boolean)` | `-` | Configures local matching; remote loaders filter their own results by default. |
| `caseSensitive` | `boolean` | `false` | Whether built-in local matching is case-sensitive. |
| `searchFields` | `readonly ('label' \| 'value')[]` | `['label']` | Fields matched during local search. |
| `searchDelay` | `number` | `500` | Debounce delay in milliseconds for search notifications and loader calls (finite nonnegative number). |
| `fallbackOption` | `boolean \| ((value: string) => PeopleSelectOption)` | `true` | Configures how a selected ID is displayed when missing from the directory; accepts a boolean or a callback returning a fallback `PeopleSelectOption`. |
| `label` | `string` | `''` | Fallback display label for a single selected ID not yet present in the directory. |
| `defaultText` | `string` | `'-'` | Default fallback text when a selected ID is missing from the directory and `fallbackOption` is disabled. |
| `clearable` | `boolean` | `false` | Whether the selection can be cleared. |
| `emptyValue` | `PeopleSelectValue \| (() => PeopleSelectValue)` | `-` | Value or factory result emitted when clearing the field. |
| `emptyValues` | `readonly unknown[]` | `-` | Values treated as empty/unselected; inherits from form context or defaults to `[undefined, null, '']`. |

### Presentation and Contact Actions

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `-` | Direct or deferred popup editing mode; inherits from form context when omitted. |
| `needConfirm` | `boolean` | `-` | Whether deferred popup editing requires explicit confirmation before committing. |
| `beforeCommit` | `BeforeFieldCommit` | `-` | Deferred edit guard receiving `({ value, previousValue }, done, context)`. May return a boolean or Promise, or call `done`; use `context.signal` to cancel async work. |
| `open` | `boolean` | `-` | Controlled open state of the dropdown menu or popup editor. |
| `defaultOpen` | `boolean` | `false` | Initial uncontrolled open state. |
| `popupContainer` | `PopupContainer` | `-` | Mount target for the dropdown or popup editor. |
| `disabled` | `boolean` | `-` | Disables interaction. A disabled native `fieldset` cancels interactive directory searches, while calling `refresh()` can still update selected labels while disabled. |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Field size; inherits `InputGroup` or form size when omitted. |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Field surface variant; inherits `InputGroup` when omitted and falls back to `'outline'`. |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `error` | `boolean` | `-` | Explicit error state; inherits form validation state when omitted. |
| `readOnly` | `boolean` | `-` | Makes the field read-only. |
| `readPretty` | `boolean` | `-` | Renders the read-only presentation; inherits from form context when omitted. |
| `emptyText` | `string` | `-` | Placeholder text in read or label mode when empty (falls back to `'-'`). |
| `isLabel` | `boolean` | `false` | Uses label-only presentation without rendering the field wrapper. |
| `showAvatar` | `boolean` | `true` | Whether to display person avatars. |
| `showPhone` | `boolean` | `false` | Whether to show the phone call action button. |
| `showChat` | `boolean` | `false` | Whether to show the chat action button. |
| `call` | `(person: PeopleSelectOption) => void \| Promise<unknown>` | `-` | Application callback invoked for the phone action. |
| `chat` | `(person: PeopleSelectOption) => void \| Promise<unknown>` | `-` | Application callback invoked for the chat action. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderOption` | `(person: PeopleSelectOption) => ReactNode` | Customizes candidate option rows in the dropdown list. |
| `renderLabel` | `(person: PeopleSelectOption) => ReactNode` | Customizes selected person labels in the field. |
| `renderRead` | `(scope: PeopleSelectReadScope) => ReactNode` | Customizes content in `readPretty` and `isLabel` modes; receives `{ value, person, people, text }`. |
| `renderActions` | `(scope: PeopleSelectActionScope) => ReactNode` | Customizes contact actions for a person; receives `{ person, disabled }`. |
| `children` | `ReactNode` | Optional declarative `Select.Option` elements supplementing the static people catalog. |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: PeopleSelectValue) => void` | Receives the updated value when a selection is committed. |
| `onChange` | `(value: PeopleSelectValue) => void` | Receives the updated value when a selection is committed. |
| `onOpenChange` | `(open: boolean) => void` | Called when menu or popup editor visibility changes. |
| `onSearch` | `(query: string) => void` | Called when a directory search is triggered. |
| `onLoadError` | `(error: unknown, source: 'options') => void` | Called when loading people fails; the second argument is `'options'`. |
| `onActionError` | `(error: unknown, action: 'call' \| 'chat') => void` | Called when `call` or `chat` throws or rejects, receiving the error and action type. |

### Instance Methods

Access `PeopleSelectInstance` via `ref` to call the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the field. |
| `blur` | `() => void` | Removes focus from the field. |
| `refresh` | `() => Promise<void>` | Cancels pending searches and reloads the directory with an empty query. Can still be called while disabled (including inside a disabled `fieldset`) to update selected labels. |
