## Basic examples

### Basic usage

<demo src="./__demos__/TreeSelectDemo.en-US.tsx"></demo>

### Checkbox multiple selection

<demo src="./__demos__/CheckboxSelection.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

<demo src="__demos__/Appearance.en-US.tsx"></demo>

## Data and options

### Search case, matching fields, and query retention

<demo src="./__demos__/SearchOptions.en-US.tsx"></demo>

## Lifecycle and edge cases

### Passthrough option boundaries and precedence

Open an upward menu with connector lines. The field keeps ownership of visibility, selection and the mounting container.

<demo src="./__demos__/TreeSelectBoundary.en-US.tsx"></demo>

### Copying and editing

Use `icon` to select and copy text in the input. Open the panel with the icon or keyboard.

<demo src="./__demos__/OpenTriggerTarget.en-US.tsx"></demo>

## Additional examples

### Clear removable draft nodes

Clear the selected nodes in the editor. The reserved depot stays selected. Confirm to save the remaining depot.

<demo src="./__demos__/ProtectedDraftClear.en-US.tsx"></demo>

### Search with an input method

<demo src="./__demos__/TerminalSearch.en-US.tsx"></demo>

### Clearing a controlled selection

Release the controlled value to clear the field. Choose a new depot locally or restore the controlled value.

<demo src="./__demos__/TreeSelectOwnership.en-US.tsx"></demo>

### Search after loading children

Expand Coastal routes. The first request fails, so expand the branch again to retry. Search for Dock 7 and select it.

<demo src="./__demos__/TreeSelectLoadedSearch.en-US.tsx"></demo>

### Custom trigger

<demo src="./__demos__/TreeSelectTriggerDemo.en-US.tsx"></demo>

### Editing and confirming checked depots

Remove a tag or check another depot in the editor. The saved list updates on confirmation.

<demo src="./__demos__/TreeSelectDraft.en-US.tsx"></demo>

### Active row in a virtual dropdown

Open the dropdown and scroll manually. Refreshing with the same order preserves the viewport. Reopening the dropdown or moving the selected row to the end reveals that row.

<demo src="./__demos__/TreeSelectVirtualPosition.en-US.tsx"></demo>

### Independent node actions

Open the dropdown and view the hours next to North shop. Click the node label to select a pickup location.

<demo src="./__demos__/RowActions.en-US.tsx"></demo>
