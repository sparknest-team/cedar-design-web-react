## Search API

Import `Search`, `SearchProps`, `SearchField`, `SearchResult`, and `SearchInstance` from `@cedar-design/ui-react/search`. The stylesheet is `@cedar-design/ui-react/search/style`.

### Props

`Search` forwards remaining `Input` editing and deferred-presentation props (such as `maxLength`, `modelModifiers`, `open`, `defaultOpen`, `popupContainer`, `beforeCommit`, `emptyText`, `emptyValue`, `emptyValues`, `type`, `autoFocus`, and `enterKeyHint`). `SearchResult` contains `modelField`, `modelValue`, `model`, and `recentSearches`.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string \| null` | `-` | Controlled query string |
| `defaultValue` | `string` | `''` | Initial uncontrolled query string |
| `fields` | `readonly SearchField[]` | `[]` | Searchable fields (`{ value, label, placeholder? }`); renders a leading field selector when non-empty |
| `modelField` | `string` | `-` | Controlled active field key |
| `defaultField` | `string` | `-` | Initial uncontrolled active field key (defaults to `fields[0]?.value` when omitted) |
| `model` | `Record<string, unknown>` | `-` | Application query model; after a field change, the new query applies to the selected field |
| `recentSearches` | `readonly string[]` | `[]` | Search history entries; `SearchResult.recentSearches` trims whitespace, drops empty strings, and removes duplicates |
| `maxSearchHistoryCount` | `number` | `5` | Maximum number of history entries retained in `SearchResult.recentSearches` |
| `label` | `string` | `-` | Leading label text when `fields` is empty, or accessible label for the field selector |
| `placeholder` | `string` | `-` | Input placeholder (used when the active `SearchField` has no `placeholder`) |
| `searchButton` | `boolean` | `false` | Displays a primary trailing search button |
| `searchIcon` | `string` | `'search'` | Search icon name |
| `buttonText` | `string` | `-` | Search button label and accessible name for the inline search icon button |
| `buttonProps` | `ButtonProps` | `-` | Additional `Button` props forwarded to the trailing search or action button |
| `showAction` | `boolean` | `false` | Displays a trailing text action button when `searchButton` is not enabled |
| `actionType` | `'search' \| 'cancel'` | `'cancel'` | Trailing action button behavior: submit search or cancel and clear |
| `actionText` | `string` | `-` | Custom text label for the trailing action button |
| `selectStyle` | `CSSProperties` | `-` | Inline styles applied to the leading field selector |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | Outer border-radius shape |
| `background` | `string` | `-` | Outer container background |
| `inputBackground` | `string` | `-` | Inner input area background |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | Inner input visual variant |
| `size` | `ComponentSize` | `'md'` | Control size |
| `clearable` | `boolean` | `false` | Enables the clear button inside the input |
| `loading` | `boolean` | `false` | Shows loading feedback and blocks search submission while active |
| `loadingMode` | `'default' \| 'line'` | `'default'` | Loading indicator mode |
| `disabled` | `boolean` | `undefined` | Disables the search control |
| `readOnly` | `boolean` | `undefined` | Makes the search control read-only |
| `error` | `boolean` | `undefined` | Applies error styling |
| `status` | `SemanticStatus` | `undefined` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | Editing mode |
| `readPretty` | `boolean` | `undefined` | Renders the read-only presentation |
| `ariaLabel` | `string` | `-` | Accessible name for the search input (falls back to `aria-label` and `label`) |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `prefix` | `ReactNode` | Leading prefix node inside the input |
| `suffix` | `ReactNode` | Trailing extra suffix node inside the input |
| `renderLabel` | `() => ReactNode` | Customizes the leading label when `fields` is empty |
| `renderAction` | `() => ReactNode` | Customizes the trailing action button (`showAction`) content |
| `renderButtonContent` | `() => ReactNode` | Customizes the primary search button (`searchButton`) content |
| `renderButtonIcon` | `() => ReactNode` | Customizes the primary search button (`searchButton`) icon |
| `renderClearIcon` | `(scope: InputClearIconScope) => ReactNode` | Customizes the input clear button |
| `renderRead` | `(scope: { value: string \| null; text: string }) => ReactNode` | Customizes the `readPretty` presentation |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null) => void` | Receives the proposed query value on update |
| `onModelFieldChange` | `(field: string) => void` | Emitted when the active search field changes; clears the query and applies subsequent queries to the selected field |
| `onModelChange` | `(model: Record<string, unknown>) => void` | Emitted with an updated model copy when `model` and `fields` are configured |
| `onInput` | `(value: string, event: Event) => void` | Observes processed input events |
| `onChange` | `(value: string \| null, event: Event) => void` | Observes committed changes (blur/commit, field switch, history selection, or cancel) |
| `onSearch` | `(result: SearchResult, event: Event) => void` | Runs after the update commits and receives a `SearchResult` built from the current accepted value along with the originating event. Cancelling, disabling, loading, or unmounting the component discards pending search requests. Closing history or changing search fields also discards interactions with the previous history list |
| `onCancel` | `(event: Event) => void` | Emitted when the cancel action is clicked, clearing the query and discarding pending search requests |
| `onClear` | `(event: Event) => void` | Emitted when the input clear button is clicked |
| `onPressEnter` | `(event: React.KeyboardEvent<HTMLInputElement>) => void` | Emitted on `Enter` key press; triggers search in direct mode unless `preventDefault()` is called |
| `onFocus` | `(event: React.FocusEvent<HTMLInputElement>) => void` | Emitted when the input gains focus |
| `onBlur` | `(event: React.FocusEvent<HTMLInputElement>) => void` | Emitted when the input loses focus |

### Instance Methods

`ref` (`SearchInstance`) exposes the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the underlying search input |
| `blur` | `() => void` | Blurs the underlying search input |
