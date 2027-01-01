import { useState } from "react";
import type { SchedulerProps } from "@cedar-design/ui-react/scheduler";
import {
  expandSchedulerRecurrences,
  getSchedulerAvailabilityIssues,
  getSchedulerCalendarDisabledRanges,
  getSchedulerRange,
  schedulerDate,
  schedulerDateKey,
  SchedulerError,
  type SchedulerBusinessCalendar,
  type SchedulerEvent,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const overrides: NonNullable<SchedulerBusinessCalendar["overrides"]> = [
  ...[16, 17, 18, 19, 20].map((day) => ({
    date: `2026-02-${day}`,
    working: false,
    label: "Simulate holiday closure",
  })),
  { date: "2026-02-14", working: true, label: "Make-up workday" },
  { date: "2026-02-27", working: false, label: "Company holiday" },
  { date: "2026-02-28", working: true, label: "Make-up workday" },
];
const hours = [
  { daysOfWeek: [0, 1, 2, 3, 4, 5, 6], startMinute: 540, endMinute: 1080 },
];
const initialEvents: SchedulerEvent[] = [
  {
    id: "regular-job",
    title: "Regular workday task",
    start: "2026-02-26T10:00:00",
    end: "2026-02-26T11:00:00",
  },
];
export default function BusinessCalendar() {
  const [enabled, setEnabled] = useState(true);
  const [range, setRange] = useState(() =>
    getSchedulerRange("2026-02-26", "week"),
  );
  const [bookings, setBookings] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const calendar = { overrides: enabled ? overrides : [] };
  const settlements = expandSchedulerRecurrences(
    [
      {
        event: {
          id: "settlement",
          title: "Month-end settlement",
          start: "2026-02-01T09:00:00",
          end: "2026-02-01T10:00:00",
        },
        rule: {
          frequency: "monthly",
          weekOfMonth: -1,
          businessCalendar: calendar,
          count: 3,
        },
      },
    ],
    { start: new Date(2026, 1, 1), end: new Date(2026, 4, 1) },
  );
  const validateCalendar: NonNullable<SchedulerProps["beforeTransaction"]> = ({ changes }) => {
    for (const change of changes) {
      if (
        change.type === "remove" ||
        change.event.start == null ||
        change.event.end == null
      )
        continue;
      // Editor changes can extend outside the visible window: validate the full proposal.
      const disabledRanges = getSchedulerCalendarDisabledRanges(calendar, {
        start: schedulerDate(change.event.start),
        end: schedulerDate(change.event.end),
      });
      const issues = getSchedulerAvailabilityIssues(change.event, {
        disabledRanges,
      });
      if (issues.length)
        throw new SchedulerError(
          "unavailable",
          "Event includes a nonworking day",
          issues,
        );
    }
  };
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          These sample company dates illustrate a holiday, a weekend make-up day
          and month-end leave. Month-end calculations and appointment validation
          share this calendar.
        </CAlert>
        <CCheckbox
          checked={enabled}
          onChange={(v) => setEnabled(v === true)}
        >
          Enable sample holidays and make-up days
        </CCheckbox>
        <CSpace wrap>
          {settlements.map((item) => (
            <CTag key={item.id}>
              Settlement date: {schedulerDateKey(item.start!)}
            </CTag>
          ))}
        </CSpace>
        <CTag>
          2 Month 27 company holiday, 28 Saturday is a make-up workday. Add or
          move tasks before and after toggling to compare save results.
        </CTag>
        <CScheduler
          value={bookings}
          onChange={setBookings}
          defaultDate="2026-02-26"
          defaultMode="week"
          workingHours={hours}
          disabledRanges={getSchedulerCalendarDisabledRanges(calendar, range)}
          beforeTransaction={validateCalendar}
          onRangeChange={setRange}
        />
      </CSpace>
    </CConfigProvider>
  );
}
