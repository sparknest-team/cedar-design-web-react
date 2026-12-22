# Select

[API reference](./API.en-US.md)

[Examples by section](./EXAMPLES.en-US.md)

`emptyValues` defines the model values that count as unselected. Required validation in Form.Item uses the field's list when provided. [Field empty-value overrides](./__demos__/SelectEmptyValues.en-US.tsx)

Use `Select.Option` with `icon` and `suffix` to display extra content beside the option label. Use `renderLabel` on `Select.OptGroup` to customize the group heading. Keep the option label as plain text for filtering and the selected field value.

[Complete example](./__demos__/SelectDemo.en-US.tsx)

With `defaultValue`, switching between direct editing, a popup and read mode preserves the last committed selection. If the selected record is missing from the current options, the field retains its last known label when fallback options are enabled.

In direct mode, use `renderClearIcon` to customize the clear action. Spread `buttonProps` onto the button to keep its accessible name and clear behavior. Disabled selections are retained.

Use `renderSelected()` to replace the entire selected region, including multiple tags. Typing a single-select search temporarily hides the summary. Clearing the selection restores the empty field. [Selection summary example](./__demos__/SelectedSummary.en-US.tsx)

In direct mode, `loadingIcon` customizes the busy field indicator. With `loadingMode="line"`, the field shows the loading line and keeps its menu trigger. [Loading indicator example](./__demos__/LoadingIndicator.en-US.tsx)

Use `renderTrigger({ buttonProps, value, text, open })` to replace the direct-edit field with a button. Spread `buttonProps` onto the button to anchor the menu and keep keyboard navigation. The button opens the list without a text search field. [Custom trigger example](./__demos__/SelectPresentationSlots.en-US.tsx)

In click and double-click edit modes, the committed field opens the editor. The custom trigger is inside that editor, and focus returns to the committed field when the editor closes.

With `openTriggerTarget="icon"`, you can type a search term while the list is closed. Opening the list applies the term and starts any remote search.

Set `filterable={{ retainInputValue: true }}` to keep the search term visible after the menu closes. Otherwise the query resets when the menu closes. [Query retention example](./__demos__/SelectFilterableCities.en-US.tsx)

## Instance focus and remote option refresh

`focus()` focuses the input in direct mode, the reference when the popup is closed, and the editor when it is open. `blur()` removes focus from the current field. `refresh()` retries the remote options. A `fallbackOption` can keep the selected ID readable during a request failure. [Open the bilingual example](#components/select)

Closing the options cancels a queued search. `refresh()` retries the last query that was sent. While the options stay open, refreshing leaves a queued user search on its existing schedule. [Open the bilingual cancellation example](#components/select)

## Searching with an input method

Both editing modes wait for IME confirmation before updating the query. Enter and Escape remain with the input method during composition. In direct mode, closing the panel, switching to read-only, or replacing the controlled query discards unfinished composition. [Filterable example](./__demos__/SelectFilterableCities.en-US.tsx)
