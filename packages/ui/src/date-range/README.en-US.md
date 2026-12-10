# DateRange

- [Date text entry](../date/__demos__/DateTextEntry.en-US.tsx)
- [Current date and range selection](../date/__demos__/DateCurrentRange.en-US.tsx)
- [Responsive date panels](../date/__demos__/ResponsiveDatePanels.en-US.tsx)

[Half-hour quick times](__demos__/QuickTimeChoices.en-US.tsx)

[Quarter range](__demos__/QuarterRange.en-US.tsx)

[Date range limits](__demos__/DateRangeLimits.en-US.tsx)

[Rejected controlled close](__demos__/RejectedClose.en-US.tsx)

[Field example](__demos__/DateRangeExample.en-US.tsx)

[Shortcuts and controlled calendar viewport](__demos__/DateRangeFieldTools.en-US.tsx)

The field and standalone panel edit the same selection. Switching **Include time** preserves separate values for dates and date-times. [Complete grouping example](__demos__/DateRangeGrouping.en-US.tsx)

Use `onValueChange(value)` to update a controlled field or standalone picker. Use `onChange(value, dates, texts)` when you also need parsed dates and display text. When both callbacks are supplied, `onValueChange` runs first.

With endpoint grouping, a controlled value of `[null, null]` represents two empty dates. With confirmation enabled, choosing one endpoint leaves a draft. Choosing both and confirming calls `onChange`.

Import `DateRange` or `DateRangePicker` from `@cedar-design/ui-react/date-range` and load the styles from `@cedar-design/ui-react/date-range/style`.

In direct editing mode, set `openTriggerTarget="icon"` to open the panel by clicking the trigger icon. Keyboard users can still press Arrow Down in the input. The default `"field"` mode also lets users select and copy text. [Complete panel trigger example](__demos__/OpenTriggerTarget.en-US.tsx)

[Controlled popup placement](__demos__/PopupPlacement.en-US.tsx)

Focus the start or end input and open the calendar. **Now** updates the draft for that endpoint. When the start is disabled, the action updates the end. **Ok** publishes the range through `onChange`, even when the panel uses `disableConfirm`. In the two-calendar view, if both endpoints are editable and **Now** reverses the range, the panel sorts the draft before confirmation. Times move with their dates by default. Set `exchangeTime={false}` to keep each time at its original endpoint. In endpoint mode or with one endpoint locked, a reversed draft shows an error.

A standalone panel starts with the first endpoint. Use `showNowButton={false}` to hide the action. The panel uses `timeZone` and `valueFormat` to calculate the current value. [Complete delivery window example](../date/__demos__/DatePickerDemo.en-US.tsx)

The default `rangeGrouping="part"` shows two calendars. With `showTime` enabled, switch to the time view to edit both endpoints side by side. When replacing an existing range, selecting the later date first sorts the dates and preserves the original start and end times. Set `exchangeTime={true}` to move each time with its date. Click the start or end time heading to edit that endpoint. Choosing an hour or minute in the other panel also switches the active endpoint. Switching views clears the hover preview and preserves the selected dates. After returning to the calendar, choosing a date in either month edits the active endpoint and keeps its time. Both calendars pass the same active endpoint to `dateRender` as `type` and to `disabledDate` as its second argument.

## Editing one endpoint at a time

Set `rangeGrouping="endpoint"` to edit the start and end in one calendar. The calendar highlights the active endpoint. With time selection enabled, the half-hour choices respect the active endpoint’s restrictions. You can correct a reversed draft before confirming it.

In endpoint mode the panel uses one calendar width. With time enabled, the shortcut time column adds 76px by default. Set `--c-date-picker-quick-time-width` on an ancestor of the panel to adjust it.

Each endpoint button shows its date. The footer shows the active endpoint’s time in the calendar and its date in the time view. Set `timePickerProps.format` to customize the footer format. The endpoint button’s accessible description identifies the start or end.

The footer can display shortcuts and range order feedback. With `showTime`, select the time to edit it, then select the date on the same button to return to the calendar. Set `format="YYYY-MM-DD HH:mm"` to show just hours and minutes. Editing a minute preserves the existing seconds.

```tsx
import { useState } from "react";

export default function DeliveryWindow() {
  const [window, setWindow] = useState(["2026-12-02 09:00:00", "2026-12-05 18:00:00"]);
  return <section aria-label="Delivery window">
    <CDateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false} value={window}
      onChange={next => {
        if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setWindow(next);
      }}/>
    <output>{window.join(" – ")}</output>
  </section>;
}
```

## Custom separator

Use `separator` for the text separator, including in the read view. In direct edit mode, `renderSeparator` can supply custom field content. [Customize the date range separator](./__demos__/DateRangeSeparator.en-US.tsx)

## DateRangePicker

[Panel options and interaction example](__demos__/DateRangePickerOptions.en-US.tsx)

[Shortcuts for date and range panels](../date/__demos__/DatePanelTools.en-US.tsx)

[Standalone panel example](__demos__/DateRangePickerExample.en-US.tsx)

Without an explicit viewport, DateRangePicker opens at the saved start month and the following month. Use pickerValue or defaultPickerValue to display two nonadjacent months. Choosing an available shortcut requests its target viewport even when hover preview is disabled.

[Standalone panel limits and custom confirmation](./__demos__/DateRangeEntryBoundary.en-US.tsx)

[Endpoint locks and panel closure](./__demos__/DateRangeEndpointLocks.en-US.tsx)

## Customize field buttons

In direct edit mode, `renderSuffixIcon` receives `focus` and `popupOpen` and renders inside the native button. `renderClearIcon` provides `buttonProps` and `clear(event)`. [Customize the open and clear buttons](./__demos__/DateRangeFieldIcons.en-US.tsx)

## Customize selected content

`renderSelected` replaces the default input in direct edit mode. The instance’s `focus()` method focuses the named calendar button. Press Enter to open the panel. [Custom selected content](./__demos__/DateRangeSelectedSummary.en-US.tsx)

## Custom trigger

In direct edit mode, `renderTrigger` replaces the field trigger. Spread `buttonProps` on a native button to keep its label, keyboard controls, and panel association. The callback also provides `value`, `text`, and `open`. [Custom trigger](__demos__/CustomDateRangeTrigger.en-US.tsx)
