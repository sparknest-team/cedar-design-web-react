import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";
const initialEvents: SchedulerEvent[] = [
  {
    id: "cross-weekend",
    title: "Project spanning a weekend",
    start: "2026-09-18",
    end: "2026-09-22",
    allDay: true,
  },
  {
    id: "weekend",
    title: "Weekend duty",
    start: "2026-09-19T10:00:00",
    end: "2026-09-19T11:00:00",
  },
  {
    id: "wednesday",
    title: "Wednesday review",
    start: "2026-09-16T14:00:00",
    end: "2026-09-16T15:00:00",
  },
];
export default function SchedulerHiddenDays() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [weekends, setWeekends] = useState(true),
    [wednesday, setWednesday] = useState(false);
  const hidden = [...(weekends ? [0, 6] : []), ...(wednesday ? [3] : [])];
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Hiding dates changes only the display. Events still count toward
          capacity and conflicts. Weekend-spanning tasks appear on Friday and
          Monday. Dragging to Monday saves the actual Monday date. Compare week,
          month and agenda views.
        </CAlert>
        <CSpace wrap>
          <CCheckbox
            checked={weekends}
            onValueChange={(v) => setWeekends(v === true)}
          >
            Hide weekends
          </CCheckbox>
          <CCheckbox
            checked={wednesday}
            onValueChange={(v) => setWednesday(v === true)}
          >
            Hide Wednesday
          </CCheckbox>
          <CTag>Complete data: {events.length} records</CTag>
        </CSpace>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-18"
          defaultMode="month"
          modes={["week", "month", "agenda"]}
          hiddenDays={hidden}
          firstDayOfWeek={0}
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
