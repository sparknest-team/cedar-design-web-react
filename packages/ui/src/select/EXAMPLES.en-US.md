## Basic examples

### Basic usage

Choose an option, then clear the selection.

<demo src="./__demos__/BasicSelection.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

<demo src="./__demos__/AppearanceStates.en-US.tsx"></demo>

### Control sizes

Compare five control sizes and three variants, then clear and restore selected values to compare single-line tags.

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

### Label for an icon-trigger field

<demo src="./__demos__/IconTriggerFieldLabel.en-US.tsx"></demo>

## Selection modes and options

### Multiple selection

Compare two ways to present multiple selections.

<demo src="./__demos__/MultipleSelection.en-US.tsx"></demo>

### Option groups and selection

Choose delivery stops from a group of route options.

<demo src="./__demos__/SelectDemo.en-US.tsx"></demo>

### Single-selection confirmation

Compare selecting immediately with saving the selection after confirmation.

<demo src="./__demos__/SelectSingleConfirmation.en-US.tsx"></demo>

### Identical labels, distinct values

Remove the second selected device to remove ID 2 and keep ID 1.

<demo src="./__demos__/SelectDistinctValues.en-US.tsx"></demo>

### Allow Create

Enter a new city in either the single or multiple selector, then choose it from the menu.

<demo src="./__demos__/SelectCreateOption.en-US.tsx"></demo>

### Fallback Option

Show missing city values with a custom fallback label in single and multiple selection.

<demo src="./__demos__/SelectFallbackOption.en-US.tsx"></demo>

### Option groups

<demo src="./__demos__/SelectCityGroups.en-US.tsx"></demo>

### Group spacing

Open the menu to compare group title spacing and the starting alignment of labels.

<demo src="./__demos__/SelectGroupSpacing.en-US.tsx"></demo>

### Child component options

<demo src="./__demos__/SelectChildOptions.en-US.tsx"></demo>

## Search and filtering

### Filterable selection

<demo src="./__demos__/SelectFilterableCities.en-US.tsx"></demo>

### Retaining a query

Compare what happens to the query when the options close.

<demo src="./__demos__/RetainedQuery.en-US.tsx"></demo>

### Searching with an input method

Enter 上海 in the field or dialog and confirm the input method candidate before selecting a pickup location.

<demo src="./__demos__/PickupSearch.en-US.tsx"></demo>

### Search Matching

Change the matching fields and case sensitivity, then search for Apple, apple, or USER_A.

<demo src="./__demos__/SelectSearchMatching.en-US.tsx"></demo>

### Dropdown scrolling

<demo src="./__demos__/SelectDropdownScroll.en-US.tsx"></demo>

### Virtual list

<demo src="./__demos__/SelectVirtualScroll.en-US.tsx"></demo>

## Content and dropdown customization

### Custom selected content

The selected city displays a plus icon next to its name.

<demo src="./__demos__/SelectedSummary.en-US.tsx"></demo>

### Selected tag styles

<demo src="./__demos__/SelectTagOptions.en-US.tsx"></demo>

### Custom dropdown header

<demo src="./__demos__/SelectMenuRegions.en-US.tsx"></demo>

### Custom dropdown footer

<demo src="./__demos__/SelectMenuFooter.en-US.tsx"></demo>

### Slots Review

<demo src="./__demos__/SelectPresentationSlots.en-US.tsx"></demo>

### External option actions

Open the list to view North shop hours from a button outside it. Return to the field to choose a pickup location with the arrow keys and Enter.

<demo src="__demos__/ExternalOptionAction.en-US.tsx"></demo>

## Value model and linked fields

### Selection Data Flow

<demo src="./__demos__/SelectSelectionDataFlow.en-US.tsx"></demo>

### Empty recognition and clear output

Clear each selector and compare the resulting model values.

<demo src="./__demos__/SelectEmptyValues.en-US.tsx"></demo>

### Linked selections

Changing the province clears the city selection and updates its options.

<demo src="./__demos__/SelectLinkedFields.en-US.tsx"></demo>

### Interactive states

<demo src="./__demos__/SelectFieldStates.en-US.tsx"></demo>

### Interaction state comparison

Open the direct menu, then disable the field or make it read-only. The menu closes and waits for explicit activation after editing is restored.

<demo src="./__demos__/SelectInteractionGuard.en-US.tsx"></demo>

## Async data and search

### Loading

Toggle loading to compare the default indicator, loading line, and multiple selection.

<demo src="./__demos__/LoadingIndicator.en-US.tsx"></demo>

### Async options and refresh

Check the selected label during a failed request and after refreshing.

<demo src="./__demos__/SelectFocusAndRefresh.en-US.tsx"></demo>

### Remote search

<demo src="./__demos__/SelectRemoteResults.en-US.tsx"></demo>

### Remote search and cancellation

Compare queries canceled on close with the query sent again on refresh.

<demo src="./__demos__/SelectSearchCancellation.en-US.tsx"></demo>

### Async device labels

Load the devices to resolve the saved ID to a name. Select up to three devices.

<demo src="./__demos__/SelectAsyncDevices.en-US.tsx"></demo>

### Load options on initialization and search

<demo src="./__demos__/SelectRequestOptions.en-US.tsx"></demo>

### Replacing an asynchronous source

Switch catalogs or supply an empty array, then resolve the older request to verify that only the current source provides options.

<demo src="./__demos__/SelectAsyncReplacement.en-US.tsx"></demo>

### Shared asynchronous data source

<demo src="./__demos__/SelectSharedSource.en-US.tsx"></demo>

### Sharing a loaded option array

The parent loads one catalog for both fields and passes the same array and loading state to each Select.

<demo src="./__demos__/SelectSharedDevices.en-US.tsx"></demo>

## Configuration and lifecycle

### Copying and editing

<demo src="./__demos__/SelectOpenTarget.en-US.tsx"></demo>

### Custom trigger

Open the list with an application-defined button.

<demo src="./__demos__/CustomTrigger.en-US.tsx"></demo>

### Passthrough Options

<demo src="./__demos__/SelectPlacementComparison.en-US.tsx"></demo>

### Popup configuration and precedence

Use the external button to control visibility. The nested settings position the 272 px menu above the narrow field. Switch the checkbox to compare mounting targets.

<demo src="./__demos__/SelectPassthrough.en-US.tsx"></demo>

### Scheduler Lifecycle

<demo src="./__demos__/SelectMenuLifecycle.en-US.tsx"></demo>

### Navigation lifecycle

Open the list and move the highlight with the arrow keys. Close or deactivate the field, then reopen it to verify that the list returns to the saved stop.

<demo src="./__demos__/SelectSchedulerLifecycle.en-US.tsx"></demo>

### Scrollbar consumer lifecycle

Use the wheel or drag the thumb to scroll. To close during a drag, focus the field, press Enter to open, then drag the thumb and press Escape while holding the pointer. Reopen the list to inspect its scroll position and counters.

<demo src="./__demos__/SelectScrollLifecycle.en-US.tsx"></demo>
