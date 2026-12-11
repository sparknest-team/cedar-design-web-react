import { useState } from "react";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const initialEvents: SchedulerEvent[] = [
  {
    id: "release",
    title: "Product release",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T11:00:00",
    description: "Check release list",
  },
  {
    id: "campaign",
    title: "Special event",
    start: "2026-09-10",
    end: "2026-09-13",
    allDay: true,
  },
  {
    id: "draft",
    title: "Next issue topic",
    description: "Unscheduled. Drag onto a time slot.",
  },
];

export default function SchedulerNoResources() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <p>
        Manage release dates and work plans without passing people or devices.
        The editor hides resource fields.
      </p>
      <CScheduler
        value={events}
        onValueChange={setEvents}
        defaultDate="2026-09-09"
        modes={["day", "week", "month", "agenda"]}
      />
    </CConfigProvider>
  );
}
