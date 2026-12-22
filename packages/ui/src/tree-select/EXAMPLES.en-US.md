In multiple selection, inline dropdowns show options only while selected tags, single-item removal, and clearing are handled in the input field. Deferred confirmation panels keep the selected/clear controls and hold edits as a draft until confirmed.

A tree-backed selection field with explicit search fields and controlled selection.

## Basic examples

### Basic

Basic selection over hierarchical tree data.

<demo src="./__demos__/TreeSelectDemo.en-US.tsx"></demo>

### Checkbox multiple selection

Select a parent to check its available children. `treeCheckedStrategy="child"` publishes leaf identities; disabled nodes remain unavailable.

<demo src="./__demos__/CheckboxSelection.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Data and options

### Search Matching

`searchFields` is a readonly `('label' | 'value')[]`, defaulting to `['label']`. Multiple fields use OR matching, case-insensitive by default. `['value', 'label']` searches codes and names; `fieldNames` maps semantic fields to business fields. An empty array matches no items for a non-empty query. Values are compared as strings; object values and custom rules such as pinyin matching require `filterTreeNode`, which takes precedence and controls case handling itself.

<demo src="./__demos__/SearchMatching.en-US.tsx"></demo>

For case-sensitive `value` matching, set `searchFields={["value"]} caseSensitive` explicitly.

### Retain the query after selecting

Type Al, then select Alice: the selected value contains Alice in both fields. Without `retainInputValue` the search text clears to an empty string; with it enabled, Al remains so Alan is easy to select next. This prop does not control the selected label or whether the field is searchable; `filterable` enables searching.

<demo src="./__demos__/RetainInputValue.en-US.tsx"></demo>

The `data` prop accepts an array or `(query, { signal }) => array/Promise`. The component manages loading, cancellation, and stale-result isolation internally, calling `onLoadError` on failure. Root tree loaders remain independent of `loadMore` child loading.

## Lifecycle and edge cases

### Passthrough Options

Prefer `TreeSelectTriggerOptions` and `TreeSelectTreeOptions` when typing `triggerProps` and `treeProps`. Visibility (`open` / `defaultOpen`), `disabled`, `popupContainer`, `closeOnClickReference`, and `autoFitTransformOrigin` on Trigger are owned by TreeSelect, while tree `data`, selection/checked sets, `fieldNames`, loading, searching, `size`, and `checkable` / `selectable` are managed by top-level props. Unmanaged visual options such as `showLine` and expansion settings remain effective.

```ts
import type {
  TreeSelectTreeOptions,
  TreeSelectTriggerOptions,
} from "@cedar-design/ui-react";
```

<demo src="./__demos__/TreeSelectBoundary.en-US.tsx"></demo>

### Copying and editing

With `openTriggerTarget="icon"`, use the input area to edit or copy text and click the suffix button (or use the keyboard) to open the panel. Existing text remains copyable when editing or search is disabled.

TreeSelect inherits the source `dir`. Horizontal arrow keys expand, enter children, return, or collapse according to reading direction; vertical keys and Home/End keep logical order. Values and multiple-value arrays are not reversed in RTL, and portaled popups retain the source direction in custom containers.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>
