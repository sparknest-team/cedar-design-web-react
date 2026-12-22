Select from hierarchical option trees across multiple columns, supporting single-value, multi-value, and full-path models via `value` and `onValueChange`.

In direct multi-select mode, the dropdown displays candidate columns while the field manages selected tags, single-item removal, and clearing; confirmation editors maintain a draft with a selected-count summary and clear action, committing only on confirm. When cascading multi-select toggles a parent option, only selectable descendants update and already selected disabled descendants are retained.

## Basic examples

### Basic usage

Drill down through region columns and select a leaf node to close the popup and populate the field, with the active value shown below.

<demo src="./__demos__/BasicRegion.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Pick an axis to compare all available `variant`, `size`, or `status` options side by side while sharing the same model value and remaining configuration.

<demo src="./__demos__/FieldAppearance.en-US.tsx"></demo>

### Control Sizes

Switch `size` and `variant` to compare populated, clearable, and single-line multi-tag `Cascader` fields alongside `Select`, `Input`, and `Button`.

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

## Selection modes and paths

### Multiple

Set `multiple` to enable multi-selection, which also turns on text filtering by default.

<demo src="./__demos__/MultipleRegions.en-US.tsx"></demo>

### Check Strictly

Enable `checkStrictly` so any branch or leaf node can be selected directly; in multi-select mode, parent and child check states become independent.

<demo src="./__demos__/StrictRegions.en-US.tsx"></demo>

### Path Mode

Set `pathMode` to store and emit the full root-to-node path array; child columns and horizontal arrow-key navigation follow the inherited reading direction.

<demo src="./__demos__/RegionPaths.en-US.tsx"></demo>

### Managing selected items

Confirmation multi-select editors provide a selected count and clear action at the top of the panel: removable tags let users prune items in the draft, canceling or closing restores the committed value, and confirming publishes updates via `onValueChange`. Disabled selections remain intact when clearing, and the panel clear action operates independently of the field clear icon.

### Clearable

Set `clearable` to show a clear button that removes selectable values from the field.

<demo src="./__demos__/ClearRegion.en-US.tsx"></demo>

## Search and presentation

### Filterable

Enable `filterable` so users can type a query to search matching option paths.

<demo src="./__demos__/FilterRegions.en-US.tsx"></demo>

### Case Sensitive

`caseSensitive` defaults to `false` for built-in local path matching; combine with `searchFields` (`'label'`, `'value'`) or override matching entirely with a custom `filterOption` callback.

<demo src="./__demos__/CaseSensitiveSearch.en-US.tsx"></demo>

### Format Label

Supply `formatLabel` to customize how the selected option path is formatted inside the field.

<demo src="./__demos__/FormatRegionLabel.en-US.tsx"></demo>

## Interaction and control

### Interaction state comparison

Toggle `disabled`, `readOnly`, and `status="danger"` from external controls to compare editability and visual feedback; error styling alone does not trigger validation.

<demo src="./__demos__/InteractiveStates.en-US.tsx"></demo>

## Configuration and composition

### Passthrough Options

Forward popup positioning and offset settings via `triggerProps` while `Cascader` retains ownership of controlled `open` / `onOpenChange` and disabled behavior.

<demo src="./__demos__/PopupPlacement.en-US.tsx"></demo>

### Copying and editing

With `openTriggerTarget="icon"`, the input area stays free for typing or copying existing text while only the suffix button toggles the popup.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## Async loading and value resolution

### Loading

Set `loading` to show a pending state in the field and popup while preserving existing values and pausing selection, clearing, and tag removal.

<demo src="./__demos__/LoadingRegions.en-US.tsx"></demo>

### Load More

Use `loadMore(option, done)` to lazily load children for non-leaf branches (`isLeaf !== true`): pass `done(children)` on success or `done()` to end waiting and allow retry, while replacing `options` invalidates stale callbacks.

<demo src="./__demos__/load-more.en-US.tsx"></demo>

### Async Devices

Map custom keys with `fieldNames` and resolve preselected path IDs into human-readable labels once asynchronous device options finish loading.

<demo src="./__demos__/async-devices.en-US.tsx"></demo>
