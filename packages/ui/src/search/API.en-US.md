## API

Import `Search`, `SearchProps`, `SearchField`, `SearchResult`, and `SearchInstance` from `@cedar-design/ui-react/search`. The stylesheet is `@cedar-design/ui-react/search/style`.

### Search Props

`Search` forwards remaining `Input` editing and deferred-presentation props (such as `maxLength`, `modelModifiers`, `open`, `defaultOpen`, `popupContainer`, `beforeCommit`, `emptyText`, `emptyValue`, `emptyValues`, `type`, `autoFocus`, and `enterKeyHint`). `SearchResult` contains `modelField`, `modelValue`, `model`, and `recentSearches`.

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `value` | Controlled query string | `string \| null` | `-` |
| `defaultValue` | Initial uncontrolled query string | `string` | `''` |
| `fields` | Searchable fields (`{ value, label, placeholder? }`); renders a leading field selector when non-empty | `readonly SearchField[]` | `[]` |
| `modelField` | Controlled active field key | `string` | `-` |
| `defaultField` | Initial uncontrolled active field key (defaults to `fields[0]?.value` when omitted) | `string` | `-` |
| `model` | Application query model; after a field change, the new query applies to the selected field | `Record<string, unknown>` | `-` |
| `recentSearches` | Search history entries; `SearchResult.recentSearches` trims whitespace, drops empty strings, and removes duplicates | `readonly string[]` | `[]` |
| `maxSearchHistoryCount` | Maximum number of history entries retained in `SearchResult.recentSearches` | `number` | `5` |
| `label` | Leading label text when `fields` is empty, or accessible label for the field selector | `string` | `-` |
| `placeholder` | Input placeholder (used when the active `SearchField` has no `placeholder`) | `string` | `-` |
| `searchButton` | Displays a primary trailing search button | `boolean` | `false` |
| `searchIcon` | Search icon name | `string` | `'search'` |
| `buttonText` | Search button label and accessible name for the inline search icon button | `string` | `-` |
| `buttonProps` | Additional `Button` props forwarded to the trailing search or action button | `ButtonProps` | `-` |
| `showAction` | Displays a trailing text action button when `searchButton` is not enabled | `boolean` | `false` |
| `actionType` | Trailing action button behavior: submit search or cancel and clear | `'search' \| 'cancel'` | `'cancel'` |
| `actionText` | Custom text label for the trailing action button | `string` | `-` |
| `selectStyle` | Inline styles applied to the leading field selector | `CSSProperties` | `-` |
| `shape` | Outer border-radius shape | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `background` | Outer container background | `string` | `-` |
| `inputBackground` | Inner input area background | `string` | `-` |
| `variant` | Inner input visual variant | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `size` | Control size | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `clearable` | Enables the clear button inside the input | `boolean` | `false` |
| `loading` | Shows loading feedback and blocks search submission while active | `boolean` | `false` |
| `loadingMode` | Loading indicator mode | `'default' \| 'line'` | `'default'` |
| `disabled` | Disables the search control | `boolean` | `undefined` |
| `readOnly` | Makes the search control read-only | `boolean` | `undefined` |
| `status` | Semantic status color; inherits FormItem / Form when omitted and preserves default appearance | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `editMode` | Editing mode | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `readPretty` | Renders the read-only presentation | `boolean` | `undefined` |
| `ariaLabel` | Accessible name for the search input (falls back to `aria-label` and `label`) | `string` | `-` |

### Search Slots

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

### Search Events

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

### Search Methods

`ref` (`SearchInstance`) exposes the following methods:

| Method | Signature | Description |
| --- | --- | --- |
| `focus` | `() => void` | Focuses the underlying search input |
| `blur` | `() => void` | Blurs the underlying search input |

## Types

```ts
import {
  Search,
  type SearchActionType,
  type SearchEditMode,
  type SearchEmits,
  type SearchExpose,
  type SearchField,
  type SearchInstance,
  type SearchProps,
  type SearchResolvedProps,
  type SearchResult,
  type SearchShape,
  type SearchSlots,
} from '@cedar-design/ui-react'
```

```ts
export type SearchInstance = SearchExpose
export type SearchActionType = "search"|"cancel"
export type SearchShape = ControlShape
export type SearchEditMode = NonNullable<InputProps["editMode"]>
```

## Controlled-model protocol

Query value precedence is `value` > `model[currentField]` > uncontrolled `defaultValue`. When `model` is supplied with an active field, missing, `null`, or `undefined` entries display as `""`; keep simultaneously bound controlled props consistent in parent state. Active field precedence is `modelField` > `defaultField` > `fields[0]?.value`, and internal state never forcibly overrides controlled props.

`model` is **never mutated in place**. Every logical update emits a shallow-copied object through `onModelChange`, resetting other declared `fields` keys to `undefined` while preserving undeclared properties and writing the query to the active field. Switching fields in the leading selector produces a single `onModelFieldChange(nextField)` → `onValueChange("")` → `onModelChange(nextModel)` → `onChange("", event)` sequence and focuses the input. Parent components may reject controlled proposals: `Enter`, search button clicks, and history selections wait one render commit before reading the actually accepted field, keyword, and `model` to build the `SearchResult` passed to `onSearch`.

`recentSearches` is neither filtered by the current input text nor persisted internally. `SearchResult.recentSearches` emitted to `onSearch` trims whitespace, drops empty strings, deduplicates entries, and caps the list at `maxSearchHistoryCount` (blank queries are not added, and non-finite or negative limits are treated as `0`). Clearing the input does not submit a search; clicking the cancel action (`showAction` with `actionType="cancel"`) proposes `""`, cancels pending search submissions, and fires `onCancel` and `onChange("", event)` without submitting a search.

In direct editing (`editMode="direct"`), typing fires `onInput` before `onValueChange`, while `onChange` fires only when a committed value changes. Activating the clear button emits `onClear` → `onInput` → `onValueChange` (plus `onModelChange` once when `model` and `fields` are active) → `onChange` without triggering `onSearch`. `disabled`, `readOnly`, `readPretty`, and `loading` block search submission, cancel, history selection, and field switching; `disabled` and `readOnly` inherit from `Form`, `FormItem`, and `InputGroup`, and entering a blocked state or unmounting discards pending search submissions.

### Appearance and editing modes

Standalone `Search` defaults `editMode` to `'direct'` and also supports `'click'` and `'dblclick'` deferred popup editing as well as `readPretty` presentation. `shape` defaults to `'default'`, with default corner geometry driven by `--c-search-field-border-radius` (`var(--c-sys-radius-md)`). The inner `Input` supports five sizes (`xs`–`xl`), while outer bar spacing and density are customizable through `--c-search-*` CSS variables.

### Forwarded Input props

Native `name`, `form`, `aria-*`, `data-*`, and text-limit props passed to `Search` forward to the active `Input` according to editor ownership, retaining `Input`'s default `autoComplete="off"` behavior. The component coordinates `id`, `name`, `tabIndex`, `aria-hidden`, and `aria-busy` across direct and deferred editors so inactive inputs never compete for native form identity.

## CSS Variables

<!-- component-css-variables:start -->

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                  | Default / condition                    | Affected styles       |
| ----------------------------------------- | -------------------------------------- | --------------------- |
| `--c-search-action-text-color`            | `var(--c-sys-color-content-primary)`   | `color`               |
| `--c-search-action-font-size`             | `16px`                                 | `font-size`           |
| `--c-search-action-spacing-inline-start`  | `16px`                                 | `margin-inline-start` |
| `--c-search-background-color`             | `var(--c-sys-color-surface-default)`   | `background`          |
| `--c-search-icon-color`                   | `var(--c-sys-color-content-secondary)` | `color`               |
| `--c-search-field-background-color`       | `var(--c-sys-color-surface-muted)`     | `background`          |
| `--c-search-field-border-radius`          | `var(--c-sys-radius-md)`               | `border-radius`       |
| `--c-search-field-size-min-height`        | `32px`                                 | `min-height`          |
| `--c-search-field-spacing-padding`        | `0`                                    | `padding`             |
| `--c-search-history-item-border-color`    | `var(--c-sys-color-border-default)`    | `border-bottom`       |
| `--c-search-history-item-text-color`      | `var(--c-sys-color-content-primary)`   | `color`               |
| `--c-search-history-item-size-min-height` | `44px`                                 | `min-height`          |
| `--c-search-history-spacing-padding`      | `8px 16px 24px`                        | `padding`             |
| `--c-search-icon-spacing`                 | `8px`                                  | `margin-inline-end`   |
| `--c-search-label-text-color`             | `var(--c-sys-color-content-primary)`   | `color`               |
| `--c-search-label-font-size`              | `16px`                                 | `font-size`           |
| `--c-search-label-spacing-inline-end`     | `10px`                                 | `margin-inline-end`   |
| `--c-search-opacity-disabled`             | `0.6`                                  | `opacity`             |
| `--c-search-select-icon-size`             | `18px`                                 | `font-size`           |
| `--c-search-select-icon-spacing`          | `2px`                                  | `margin-inline-start` |
| `--c-search-select-size-max-width`        | `120px`                                | `max-width`           |
| `--c-search-select-size-min-width`        | `96px`                                 | `min-width`           |
| `--c-search-size-icon`                    | `16px`                                 | `font-size`           |
| `--c-search-size-min-height`              | `32px`                                 | `min-height`          |
| `--c-search-spacing-padding`              | `0`                                    | `padding`             |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-search-action-text-color: var(--c-sys-color-content-primary);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
