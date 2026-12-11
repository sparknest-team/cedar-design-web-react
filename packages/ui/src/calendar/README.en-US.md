# Calendar

Import Calendar from `@cedar-design/ui-react/calendar` and load `@cedar-design/ui-react/calendar/style`. The forwarded ref points to the root div.

| Prop | Behavior |
| --- | --- |
| value, defaultValue | Controlled date or initial uncontrolled date, supplied as a Date. Defaults to today. |
| mode, defaultMode | Controlled or initial view. Accepts month or year and defaults to month. |
| modes | Views offered by the header. Includes both month and year by default. |
| allowSelect | Defaults to true. Turn it off to keep navigation available while disabling selection. |
| panel, panelWidth | Enable the compact panel and optionally set its width in pixels. The compact year panel selects a month. |
| panelTodayBtn | Adds a Today button to the compact panel footer. |
| dayStartOfWeek, isWeek | Start the week on Sunday (0, default) or Monday (1). Enable isWeek to show week numbers. |
| renderHeader, renderCell | Customize the heading with {year, month} or date content with {year, month, date}. Months are one-based. |
| onChange, onValueChange, onPanelChange | Selecting a date invokes these callbacks in order with a Date. Paging alone invokes only onPanelChange. |
| onModeChange | Receives month or year. Update the mode prop to accept a controlled view change. |

Tab into the dates, use arrow keys to move focus, and press Enter or Space to select. The full year view selects individual days. The compact year view shows three months per row and selects the first day of the chosen month.

In the full year view, `renderCell` receives the civil date for each day shown. With `isWeek`, you can select a date anywhere inside its day cell. [Annual inventory calendar](./__demos__/CalendarYearDemo.en-US.tsx)

When switching views hides the previously focused date, Tab enters the cell for the displayed page date. Switching views preserves the selection.

Use `CalendarEmits` to type date selection, panel navigation, and mode changes. Use `CalendarSlots` for custom cells and headers.

Custom content inside a date cell participates in that cell’s click and focus behavior. Controls rendered outside the cell through a React portal keep their own interaction.
