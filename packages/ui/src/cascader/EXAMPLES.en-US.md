Hierarchical option selection across multiple columns, supporting single-value, multi-value, and full-path models via `value` and `onValueChange`.

In direct multi-select mode, the dropdown displays candidate columns while the field manages selected tags, single-item removal, and clearing; confirmation editors maintain a draft with a selected-count summary and clear action, committing only on confirm. When cascading multi-select toggles a parent option, only selectable descendants update and already selected disabled descendants are retained.

## Basic examples

### Basic usage

Select through region columns and pick a leaf node to close the popup and populate the full path, with the current value displayed below.

<demo src="./__demos__/BasicRegion.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose an axis to compare all available `variant`, `size`, or `status` values side by side while sharing the same content and model value.

<demo src="./__demos__/FieldAppearance.en-US.tsx"></demo>

### Control Sizes

Switch `size` and `variant` to compare populated, clearable, and single-line multi-tag `Cascader` fields alongside `Select`, `Input`, and `Button`.

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

## Selection modes and paths

### Multiple

Set `multiple` to enable multi-selection, which turns on search filtering by default.

<demo src="./__demos__/MultipleRegions.en-US.tsx"></demo>

### Check Strictly

Enable `checkStrictly` so any branch or leaf node can be selected directly; in multi-select mode, parent and child check states become independent.

<demo src="./__demos__/StrictRegions.en-US.tsx"></demo>

### Path Mode

Set `pathMode` to store and emit the full root-to-node path array; child columns and horizontal arrow-key navigation follow the inherited reading direction.

<demo src="./__demos__/RegionPaths.en-US.tsx"></demo>

### Managing selected items

Confirmation multi-select editor panels display a selected-count summary, removable tags, and a clear action above the option columns. Removing items or clearing updates the draft first: closing or cancelling restores the committed value, while confirming submits the draft. Selected disabled items are preserved, actions pause while an asynchronous `beforeCommit` guard is pending, and the panel clear action remains independent of the field clear icon.

### Clearable

Set `clearable` to allow clearing selectable values from the field.

<demo src="./__demos__/ClearRegion.en-US.tsx"></demo>

## Search and presentation

### Filterable

Enable `filterable` so users can search matching option paths in the input field.

<demo src="./__demos__/FilterRegions.en-US.tsx"></demo>

### Case Sensitive

`caseSensitive` defaults to `false` for built-in local path matching; combine with `searchFields` (`'label'`, `'value'`) or override matching with a custom `filterOption` callback.

<demo src="./__demos__/CaseSensitiveSearch.en-US.tsx"></demo>

### Format Label

Supply `formatLabel` to customize how the selected option path is formatted inside the field.

<demo src="./__demos__/FormatRegionLabel.en-US.tsx"></demo>

## Interaction and control

### Interaction state comparison

Toggle `disabled` and `readOnly` outside the field to compare editability and interaction feedback.

<demo src="./__demos__/InteractiveStates.en-US.tsx"></demo>

## Configuration and composition

### Passthrough Options

Use `CascaderTriggerOptions` to type `triggerProps` for popup placement and offset while `Cascader` retains ownership of `open` / `onOpenChange`, top-level `popupContainer`, and disabled state.

```ts
import type { CascaderTriggerOptions } from "@cedar-design/ui-react/cascader";
```

<demo src="./__demos__/PopupPlacement.en-US.tsx"></demo>

### Copying and editing

With `openTriggerTarget="icon"`, use the input area to edit or copy text and the suffix button to open the popup.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## Async loading and value resolution

### Loading

Set `loading` to display a pending state in the field and dropdown.

<demo src="./__demos__/LoadingRegions.en-US.tsx"></demo>

### Load More

Use `loadMore(option, done)` to lazily load children for non-leaf branches (`isLeaf !== true`): call `done(children)` on success or `done()` to end waiting and allow retry, while replacing `options` invalidates stale callbacks.

<demo src="./__demos__/load-more.en-US.tsx"></demo>

### Async Devices

Map custom keys with `fieldNames` and resolve preselected path IDs into labels once asynchronous device options finish loading.

<demo src="./__demos__/async-devices.en-US.tsx"></demo>
