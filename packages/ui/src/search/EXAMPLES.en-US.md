Search submits keywords and controlled field models, with optional search buttons and controlled recent search history. The component does not persist history internally; store `recentSearches` from `onSearch` in local storage, a server, or state management and pass it back via `recentSearches`. The application handles requests and `loading`.

`emptyValue` defines the output of an existing clear action. Omission preserves the component fallback. It does not change `emptyValues` recognition or `Form` reset defaults.

## Basic examples

### Basic usage

Enter a keyword and press Enter. The first example has one input and one submitted value.

<demo src="./__demos__/KeywordSearch.en-US.tsx"></demo>

## Appearance and states

### Appearance configuration comparison

Choose a dimension to compare all its values side by side while keeping other settings and content identical.

<demo src="./__demos__/Appearance.en-US.tsx"></demo>

## Data and options

### Search button

Clicking the search button triggers the same `onSearch` callback as pressing Enter.

<demo src="./__demos__/TicketSearchButton.en-US.tsx"></demo>

### With Fields

Configure `fields` to prepend a field selector and submit queries scoped to the selected field.

<demo src="./__demos__/TicketSearchFields.en-US.tsx"></demo>

### Controlled history

Persist `recentSearches` returned from `onSearch` and pass it back through `recentSearches`.

<demo src="./__demos__/SavedTicketQueries.en-US.tsx"></demo>

## Customization and slots

### History presentation and slots

Customize labels, action controls, and search buttons with render props alongside history presentation modes.

<demo src="./__demos__/SwitchSearchPresentation.en-US.tsx"></demo>

## Interaction and control

### State Lab

Toggle `disabled` and `readOnly` states on the same instance to inspect input and loading presentation.

<demo src="./__demos__/SearchInteractionStates.en-US.tsx"></demo>

### Loading

Display waiting feedback on the field and search button with `loading`, or display read-only content with `readOnly`.

<demo src="./__demos__/SearchLoadingFeedback.en-US.tsx"></demo>

### Controlled Fields

Synchronize multi-field criteria with controlled `modelField` / `onModelFieldChange` and `model` / `onModelChange`, allowing the parent to accept or reject proposed updates.

<demo src="./__demos__/ControlledSearchCriteria.en-US.tsx"></demo>

### Native forms and search history

The active keyword input owns its configured `id` and `name` for native form submission. A nonempty `recentSearches` list enables inline history, while application-controlled `loading` keeps editing available and blocks repeat searches.

<demo src="./__demos__/SearchNativeForm.en-US.tsx"></demo>
