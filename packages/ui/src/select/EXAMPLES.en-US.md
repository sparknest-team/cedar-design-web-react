Select one or multiple items from an option list with shared field presentation and controlled state via `value` and `onValueChange`.

In `direct` multi-select mode, the dropdown lists candidate options while the field handles selected tags, single-item removal, and clearing. Confirmation editors retain a selected summary and clear action, keeping changes as a draft until confirmed.

## Basic examples

### Basic

Click to open the option list, select an item to populate the field and close the dropdown, or clear to choose again. This example demonstrates single selection.

<demo src="./__demos__/BasicSelection.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical. Change the other settings to inspect combinations; input specimens share one value.

Select inherits source `dir`. Standalone fields align to inline start; FormItem alignment still takes precedence when inherited. Explicit `left` / `right` alignment remains physical. Tags keep their array order and empty-search Backspace removes the last closable value. Dropdowns and picker panels retain source direction, including in a custom `popupContainer`.

<demo src="./__demos__/AppearanceStates.en-US.tsx"></demo>

### Control Sizes

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

## Selection modes and options

### Multiple

<demo src="./__demos__/MultipleSelection.en-US.tsx"></demo>

### Single-selection confirmation

Applies only to overlay editing. Single selection commits and closes on choice by default; `needConfirm` keeps a draft until confirmation. Multiple selection defaults to confirmation. Submission still runs form validation and `beforeCommit`; rejection keeps the editor open.

<demo src="./__demos__/SelectSingleConfirmation.en-US.tsx"></demo>

### Same Label

<demo src="./__demos__/SelectDistinctValues.en-US.tsx"></demo>

### Optgroup

<demo src="./__demos__/SelectCityGroups.en-US.tsx"></demo>

### Group Spacing

<demo src="./__demos__/SelectGroupSpacing.en-US.tsx"></demo>

### Managing selected items

Confirmation multi-select panels display the selected count and a clear action at the top, rendering removable tags above the option list. Removing items or clearing modifies the draft first—closing or cancelling restores the saved value, and changes commit only upon confirmation. Disabled selections are preserved, actions pause while an async commit is pending, and the panel clear control operates independently of the field clear icon.

### Options Review

<demo src="./__demos__/SelectChildOptions.en-US.tsx"></demo>

### Allow Create

<demo src="./__demos__/SelectCreateOption.en-US.tsx"></demo>

### Fallback Option

<demo src="./__demos__/SelectFallbackOption.en-US.tsx"></demo>

## Search and filtering

### Filterable

<demo src="./__demos__/SelectFilterableCities.en-US.tsx"></demo>

### Search Matching

`searchFields` is a readonly `('label' | 'value')[]`, defaulting to `['label']`. Multiple fields use OR matching, case-insensitive by default. `['value', 'label']` searches codes and names; `fieldNames` maps semantic fields to business fields. An empty array matches no items for a nonempty query. Values are compared as strings; object traversal, object values and pinyin matching require a custom `filterOption` callback.

<demo src="./__demos__/SelectSearchMatching.en-US.tsx"></demo>

### Dropdown Scroll

<demo src="./__demos__/SelectDropdownScroll.en-US.tsx"></demo>

### Virtual List

<demo src="./__demos__/SelectVirtualScroll.en-US.tsx"></demo>

## Content and dropdown customization

### Tag Props

<demo src="./__demos__/SelectTagOptions.en-US.tsx"></demo>

### Custom Header

<demo src="./__demos__/SelectMenuRegions.en-US.tsx"></demo>

### Custom Footer

<demo src="./__demos__/SelectMenuFooter.en-US.tsx"></demo>

### Custom Label

<demo src="./__demos__/SelectedSummary.en-US.tsx"></demo>

### Slots Review

Use the option's plain-text `label` for search, `renderOption` for list content, and `renderLabel` for the selected label. Group options with `{ isGroup: true, label, options }`.

<demo src="./__demos__/SelectPresentationSlots.en-US.tsx"></demo>

## Value model and linked fields

### Selection Data Flow

<demo src="./__demos__/SelectSelectionDataFlow.en-US.tsx"></demo>

### Linkage

Demonstrates linked selection fields where changing the primary selection resets and updates the dependent options.

<demo src="./__demos__/SelectLinkedFields.en-US.tsx"></demo>

### Custom field names

Use the `fieldNames` prop to map custom `value`, `label`, `disabled`, `tagProps`, and `render` keys in `options` objects.

### Empty recognition and clear output

This example keeps an empty string as the valid All option and clears to `null`. Compare the selected All option with the cleared state in the model output. Deleting the search query does not remove the selected value. The additional fields show multiple selection clearing to `[]` and a factory explicitly producing `undefined`, each with its own model output.

<demo src="./__demos__/SelectEmptyValues.en-US.tsx"></demo>

### Interaction state comparison

Toggle disabled and read-only states, then interact with the same instance. Recovery controls remain outside the target.

<demo src="./__demos__/SelectFieldStates.en-US.tsx"></demo>

## Async data and search

### Loading

<demo src="./__demos__/LoadingIndicator.en-US.tsx"></demo>

### Search

<demo src="./__demos__/SelectRemoteResults.en-US.tsx"></demo>

### Async Devices

<demo src="./__demos__/SelectAsyncDevices.en-US.tsx"></demo>

### Async Source

<demo src="./__demos__/SelectSharedSource.en-US.tsx"></demo>

### Async Data

<demo src="./__demos__/SelectRequestOptions.en-US.tsx"></demo>

## Configuration and lifecycle

### Passthrough Options

<demo src="./__demos__/SelectPlacementComparison.en-US.tsx"></demo>

### Scheduler Lifecycle

<demo src="./__demos__/SelectMenuLifecycle.en-US.tsx"></demo>

### Copying and editing

With `openTriggerTarget="icon"`, use the input area to edit or copy and the suffix button to open. Existing text remains copyable when editing or search is disabled.

<demo src="./__demos__/SelectOpenTarget.en-US.tsx"></demo>
