## Basic examples

### Basic usage

<demo src="__demos__/BasicRegion.en-US.tsx"></demo>

### Delivery area and depot search

<demo src="__demos__/CascaderDemo.en-US.tsx"></demo>

## Appearance and states

### Compare appearance

<demo src="__demos__/FieldAppearance.en-US.tsx"></demo>

### Form control size comparison

<demo src="../field-decorator/__demos__/ControlSizes.en-US.tsx"></demo>

## Selection modes and paths

### Multiple regions

<demo src="__demos__/MultipleRegions.en-US.tsx"></demo>

### Independent parent and child selection

<demo src="__demos__/StrictRegions.en-US.tsx"></demo>

### Full paths

<demo src="__demos__/RegionPaths.en-US.tsx"></demo>

### Single, multiple, and path values

<demo src="__demos__/SelectionModes.en-US.tsx"></demo>

### Retry an immediate selection

Select South district twice. The first attempt is rejected and the editor restores the saved paths. The second attempt saves both routes.

<demo src="__demos__/PickupRouteDraft.en-US.tsx"></demo>

### Strict branch selection

Select a parent to check its available leaves. Enable strict mode and check the same parent to save only its own value.

<demo src="./__demos__/StrictBranchSelection.en-US.tsx"></demo>

### Clear the selected region

<demo src="__demos__/ClearRegion.en-US.tsx"></demo>

## Search and presentation

### Search regions

<demo src="__demos__/FilterRegions.en-US.tsx"></demo>

### Format the path label

<demo src="__demos__/FormatRegionLabel.en-US.tsx"></demo>

### Match case

<demo src="__demos__/CaseSensitiveSearch.en-US.tsx"></demo>

### Search with an input method

<demo src="__demos__/SearchComposition.en-US.tsx"></demo>

### Focus when search results change

Press Arrow Down in the search field to focus North Port. Use the pointer to remove North Port, then clear the remaining results. Focus moves to South Port and then returns to the search field.

<demo src="__demos__/CascaderSearchFocus.en-US.tsx"></demo>

## Interaction and control

### Toggle field states

<demo src="__demos__/InteractiveStates.en-US.tsx"></demo>

### Disabled, read-only, and error states

<demo src="__demos__/FieldStates.en-US.tsx"></demo>

## Configuration and composition

### Popup placement and visibility

<demo src="__demos__/PopupPlacement.en-US.tsx"></demo>

### Field and icon triggers

<demo src="__demos__/OpenTriggerTarget.en-US.tsx"></demo>

### Open from the icon and position the popup

<demo src="__demos__/PopupControl.en-US.tsx"></demo>

### Open a selection panel from a custom button

<demo src="__demos__/CascaderInlineMenu.en-US.tsx"></demo>

## Async loading and value resolution

### Loading

<demo src="__demos__/LoadingRegions.en-US.tsx"></demo>

### Load children on demand

<demo src="__demos__/load-more.en-US.tsx"></demo>

### Display device names for saved IDs

<demo src="__demos__/async-devices.en-US.tsx"></demo>

### Standalone virtual selection panel

Focus the first item and press Arrow Up to wrap to the last option. Press it again to skip the disabled Zone 58. Try multiple selection, full paths, or expanding the on-demand zone.

<demo src="__demos__/VirtualPanel.en-US.tsx"></demo>

### Replace a loading branch

Open Port, then open Original berth to start loading. Replace the option and open Replacement berth. Complete the old request before the current one. Only the current child appears.

<demo src="__demos__/ChildSourceReplacement.en-US.tsx"></demo>
