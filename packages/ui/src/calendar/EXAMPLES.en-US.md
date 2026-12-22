Display a monthly or yearly calendar with single-date selection, custom cell content, and controlled state. Use Date for form date inputs, DatePicker for complex panel-based picking, and Scheduler for schedule planning.

`allowSelect={false}` blocks date selection and disables the Today button. Previous and next navigation remain available without changing the selected value.

`dayStartOfWeek`, `isWeek`, and `modes` update dynamically. With controlled `mode`, the built-in switch calls `onModeChange` and the parent decides whether to accept it; `defaultMode` only initializes uncontrolled mode.

`panel` uses compact views: the year view shows month choices and the month view shows compact dates. `panelWidth` sets a dynamic width in pixels; `panelTodayBtn` shows a footer Today button, whose selection respects `allowSelect`.

Use Tab to enter the date area, arrow keys to move focus, and Enter or Space to select. Moving focus does not change the selection. The compact year panel moves by month; browsing remains available when selection is disabled.

`renderCell` receives `{ year, month, date }` for dates in month and full year views. The compact year panel displays month choices and does not invoke `renderCell`. Selecting a date or Today triggers `onChange`, `onValueChange`, and `onPanelChange`; navigating pages or changing the displayed year or month triggers `onPanelChange`. Switching modes triggers `onModeChange`.

When the timestamp of controlled `value` changes, the view moves to that date. Browsing or passing the same timestamp again does not reset the view. External updates do not trigger an additional `onPanelChange`.

## Basic examples

### Basic usage

Display and select a single date.

<demo src="./__demos__/CalendarDemo.en-US.tsx"></demo>

## Views and date presentation

### Modes

Switch between month and year views. Turn off the compact panel to see the full calendar.

<demo src="./__demos__/CalendarModes.en-US.tsx"></demo>

### Week Options

Choose the first day of the week with `dayStartOfWeek` and toggle week numbers with `isWeek`.

<demo src="./__demos__/CalendarWeekOptions.en-US.tsx"></demo>

## Interaction and customization

### Controlled

Control the selected date via `value` and distinguish selection from page navigation with `onChange` and `onPanelChange`. Arrow keys still browse dates when selection is disabled.

<demo src="./__demos__/CalendarControlled.en-US.tsx"></demo>

### Custom Cell

Use `renderCell` to render markers below a date. Clicking the marked cell still selects the date.

<demo src="./__demos__/CalendarCustomCell.en-US.tsx"></demo>

### Custom Header

Use `renderHeader` to replace the center heading while Calendar continues to manage previous, next, Today, and mode controls.

<demo src="./__demos__/CalendarCustomHeader.en-US.tsx"></demo>
