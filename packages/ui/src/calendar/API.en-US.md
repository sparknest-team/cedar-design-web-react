## Calendar API

Import `Calendar`, `CalendarProps`, `CalendarInstance`, `CalendarMode`, and `calendarProps` from `@cedar-design/ui-react/calendar`, and load `@cedar-design/ui-react/calendar/style` for component styles.

### Calendar Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `Date` | - | Controlled selected date. |
| `defaultValue` | `Date` | - | Initial uncontrolled date; falls back to today when omitted or invalid. |
| `mode` | `CalendarMode` (`'month' \| 'year'`) | - | Controlled calendar view mode (`'month'` or `'year'`). |
| `defaultMode` | `CalendarMode` | `'month'` | Initial uncontrolled calendar view mode. |
| `modes` | `readonly CalendarMode[]` | `['month', 'year']` | Available view modes shown in the header mode switcher. |
| `allowSelect` | `boolean` | `true` | Enables or disables date selection via click or keyboard. |
| `panel` | `boolean` | `false` | Enables compact panel presentation. |
| `panelWidth` | `number` | - | Panel width in pixels when `panel` is `true`. |
| `panelTodayBtn` | `boolean` | `false` | Renders a footer Today button in compact `panel` mode. |
| `dayStartOfWeek` | `0 \| 1` | `0` | First day of the week: `0` for Sunday or `1` for Monday. |
| `isWeek` | `boolean` | `false` | Enables week mode with week numbers and selected-week highlighting. |

### Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `renderCell` | `(scope: { year: number; month: number; date: number }) => ReactNode` | Customizes extra content inside each date cell (`month` is `1–12`). |
| `renderHeader` | `(scope: { year: number; month: number }) => ReactNode` | Customizes the header period title (`month` is `1–12`). |

### Event Callbacks

| Callback | Parameters | Description |
| --- | --- | --- |
| `onValueChange` | `(date: Date) => void` | Fires when a date is selected, receiving the selected `Date`. |
| `onChange` | `(date: Date) => void` | Fires alongside `onValueChange` when the selected date changes. |
| `onPanelChange` | `(date: Date) => void` | Fires when panel navigation or date selection changes the displayed panel period. |
| `onModeChange` | `(mode: CalendarMode) => void` | Fires when switching between `'month'` and `'year'` views. |

### Ref

`ref` (`CalendarInstance`, `HTMLDivElement`) points to the calendar root `div` element.
