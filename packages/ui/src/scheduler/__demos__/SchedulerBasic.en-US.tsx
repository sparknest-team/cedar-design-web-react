import { useState } from "react";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const initialEvents: SchedulerEvent[] = [
  {
    id: "meeting",
    title: "Project sync",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T10:00:00",
  },
];

export default function SchedulerBasic() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CScheduler
        value={events}
        onValueChange={setEvents}
        defaultDate="2026-09-09"
      />
    </CConfigProvider>
  );
}
