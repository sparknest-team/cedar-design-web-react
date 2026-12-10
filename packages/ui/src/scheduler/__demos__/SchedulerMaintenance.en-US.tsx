import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";

const equipment = [
  { id: "a", label: "Device A" },
  { id: "b", label: "Device B" },
];
const ranges = [
  {
    id: "maintenance-a",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T12:00:00",
    resourceIds: ["a"],
    label: "Device A Regular maintenance",
  },
];
const initialEvents: SchedulerEvent[] = [
  {
    id: "inspection",
    title: "Sample inspection",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T10:00:00",
    resourceIds: ["a"],
  },
];

export default function SchedulerMaintenance() {
  const [maintenance, setMaintenance] = useState(true);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Device A in 10:00–12:00 maintenance, equipment B is unaffected. Toggle
          maintenance to compare availability and drag-to-save results.
        </CAlert>
        <CCheckbox
          checked={maintenance}
          onValueChange={(v) => setMaintenance(v === true)}
        >
          Enable equipment A Maintenance window
        </CCheckbox>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-09"
          defaultMode="resource-timeline"
          defaultScale="hour"
          resourceLabel="Device"
          resources={equipment}
          disabledRanges={maintenance ? ranges : []}
        />
      </CSpace>
    </CConfigProvider>
  );
}
