Single-line text input that allows free typing with suggested completions for quick entry.

`shouldOpen` controls whether the suggestion popup may open, while `filterOption` filters individual candidates; they are separate settings. The popup stays closed when there are no matching suggestions or when the field is disabled or read-only. AutoComplete does not act as a fixed list or picker.

## Basic examples

### Basic

Type freely while matching suggested completions for quick entry.

<demo src="./__demos__/AutoCompleteDemo.en-US.tsx"></demo>

### Custom text submission

Choose a suggestion to commit immediately, or confirm custom text.

<demo src="./__demos__/CustomDraft.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/AppearanceComparison.en-US.tsx"></demo>

## Matching and suggestions

### Opening Policy

Configure `shouldOpen` and `filterOption` separately to control when suggestions open and how items are matched.

<demo src="./__demos__/MatchingPolicy.en-US.tsx"></demo>

### Case Sensitive

Use `caseSensitive` and `searchFields` to control case sensitivity and which fields participate in built-in matching.

<demo src="./__demos__/CaseSensitive.en-US.tsx"></demo>

### Group Spacing

Grouped suggestions share consistent heading alignment and spacing between groups.

<demo src="./__demos__/GroupedSuggestionsFooter.en-US.tsx"></demo>

### Virtual List

Pass `virtualListProps` to enable virtual scrolling for large suggestion sets.

<demo src="./__demos__/VirtualDevicePicker.en-US.tsx"></demo>

## Content and field customization

### Custom fields and content

Map business fields with `fieldNames` and customize item rendering and the popup footer with `renderOption` and `footer`.

<demo src="./__demos__/CustomFields.en-US.tsx"></demo>

### Appearance and colors

Combine prefix/suffix adornments, semantic status colors, and input variants.

<demo src="./__demos__/FieldDecoration.en-US.tsx"></demo>

## Interaction and keyboard

### Interaction state comparison

Toggle disabled, read-only, and error states on the same instance to compare editability and feedback.

<demo src="./__demos__/FieldStates.en-US.tsx"></demo>

### Accessibility

Navigate candidates with Up/Down arrows, commit with Enter, and dismiss with Escape while keeping native text cursor movement.

<demo src="./__demos__/KeyboardGuide.en-US.tsx"></demo>

## Async data and configuration

### Remote

Pass an async loader function to `options` to fetch remote suggestions while the component manages loading states and request cancellation.

<demo src="./__demos__/RemoteSuggestions.en-US.tsx"></demo>

### Passthrough Options

Adjust popup placement and offset via `triggerProps` while keeping open and disabled states managed by the component.

<demo src="./__demos__/SuggestionPlacement.en-US.tsx"></demo>
