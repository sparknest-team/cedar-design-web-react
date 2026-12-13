import { useState } from "react";
import {
  expandSchedulerRecurrences,
  getSchedulerRange,
  schedulerDate,
  schedulerDateKey,
  type SchedulerRecurringEvent,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const presets = [
  { label: "Monthly 31 Day", value: "day31" },
  { label: "Last weekday of each month", value: "weekday" },
  { label: "Second Monday of each month", value: "monday" },
  { label: "Yearly 2 Month 29 Day", value: "leap" },
];
export default function CalendarRecurrence() {
  const [preset, setPreset] = useState("day31");
  const [interval, setInterval] = useState(1);
  const [count, setCount] = useState(6);
  const [lastDay, setLastDay] = useState(false);
  const [date, setDate] = useState("2026-01-31");
  const [range, setRange] = useState(() => getSchedulerRange(date, "month"));

  const start =
    preset === "leap"
      ? "2024-02-29"
      : preset === "day31"
        ? "2026-01-31"
        : "2026-01-01";
  const series: SchedulerRecurringEvent[] = [
    {
      event: {
        id: "calendar-plan",
        title: presets.find((item) => item.value === preset)!.label,
        start: `${start}T09:00:00`,
        end: `${start}T10:00:00`,
      },
      rule: {
        frequency: preset === "leap" ? "yearly" : "monthly",
        interval: interval || 1,
        count: count || 1,
        ...(preset === "weekday"
          ? { weekOfMonth: -1, daysOfWeek: [1, 2, 3, 4, 5] }
          : preset === "monday"
            ? { weekOfMonth: 2, daysOfWeek: [1] }
            : {
                overflow: lastDay ? ("last-day" as const) : ("skip" as const),
              }),
      },
    },
  ];
  const events = expandSchedulerRecurrences(series, range);
  const first = schedulerDate(series[0].event.start!);
  const end = new Date(first);
  end.setFullYear(end.getFullYear() + 40);
  const preview = expandSchedulerRecurrences(series, {
    start: first,
    end,
  }).slice(0, 10);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Schedule monthly or yearly. Skip missing dates or use the last day of
          the month. The last weekday rule counts Monday through Friday without
          holiday adjustments.
        </CAlert>
        <CSpace direction="column" align="stretch" wrap>
          <CFormItem
            layout="vertical"
            size="sm"
            label="Monthly and yearly recurrence"
          >
            <CRadioGroup
              aria-label="Monthly and yearly recurrence"
              value={preset}
              options={presets}
              variant="enclosed"
              size="sm"
              onValueChange={(v) => {
                setPreset(String(v));
                setDate(v === "leap" ? "2024-02-29" : "2026-01-01");
              }}
            />
          </CFormItem>
          <CInputNumber
            aria-label="Monthly or yearly interval"
            value={interval}
            min={1}
            max={12}
            onValueChange={(v) => setInterval(Number(v) || 1)}
          />
          <CTag>{preset === "leap" ? "years" : "months"}</CTag>
          <CInputNumber
            aria-label="Monthly or yearly occurrences"
            value={count}
            min={1}
            max={10}
            onValueChange={(v) => setCount(Number(v) || 1)}
          />
          <CTag>occurrences</CTag>
          {(preset === "day31" || preset === "leap") && (
            <CCheckbox
              checked={lastDay}
              onValueChange={(v) => setLastDay(v === true)}
            >
              Use month end when the date is missing
            </CCheckbox>
          )}
        </CSpace>
        <CTag>
          Future 40 first part of the year {preview.length} events (click a date
          to navigate)
        </CTag>
        <CSpace wrap>
          {preview.map((item) => (
            <CButton
              key={item.id}
              onClick={() => setDate(schedulerDateKey(item.start!))}
            >
              {schedulerDateKey(item.start!)}
            </CButton>
          ))}
        </CSpace>
        <CScheduler
          date={date}
          onDateChange={(v) => setDate(schedulerDateKey(v))}
          value={events}
          defaultMode="month"
          readOnly
          onRangeChange={setRange}
        />
      </CSpace>
    </CConfigProvider>
  );
}
