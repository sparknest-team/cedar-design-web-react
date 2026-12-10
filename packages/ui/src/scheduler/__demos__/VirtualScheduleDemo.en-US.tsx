import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type {
  SchedulerEvent,
  SchedulerResource,
  SchedulerResourceFilters,
} from "@cedar-design/ui-react/scheduler/core";
const dimensions = [
  { id: "station", label: "Station" },
  { id: "person", label: "people" },
];
const resources: SchedulerResource[] = [
  ...Array.from({ length: 100 }, (_, i) => ({
    id: `s${i}`,
    label: `Station ${String(i + 1).padStart(3, "0")}`,
    dimensionId: "station",
  })),
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `p${i}`,
    label: `Staff ${String(i + 1).padStart(3, "0")}`,
    dimensionId: "person",
  })),
];

const initialEvents: SchedulerEvent[] = Array.from({ length: 100 }, (_, i) => ({
  id: `task${i}`,
  title: `Inspection ${String(i + 1).padStart(3, "0")}`,
  start: "2026-09-22T09:00:00",
  end: "2026-09-22T10:00:00",
  resourceIds: [`s${i}`, `p${i % 20}`],
}));
export default function VirtualScheduleDemo() {
  const [events, setEvents] =
      useState<readonly SchedulerEvent[]>(initialEvents),
    [filters, setFilters] = useState<SchedulerResourceFilters>({});
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          100 stations × 20 people, total 2000 resource combinations. Only
          nearby rows are mounted. Click an empty cell to create a task or drag
          between rows. Scroll position is retained. Drag to the edge to scroll.
        </CAlert>
        <CSpace wrap>
          <CButton onClick={() => setFilters({})}>All 2000 rows</CButton>
          <CButton onClick={() => setFilters({ station: ["s0", "s1", "s2"] })}>
            before 3 stations
          </CButton>
          <CButton onClick={() => setFilters({ person: ["p0"] })}>
            People only 001
          </CButton>
          <CTag>{events.length} events</CTag>
        </CSpace>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          resourceFilters={filters}
          onResourceFiltersChange={setFilters}
          resources={resources}
          resourceDimensions={dimensions}
          resourceGroupDimensions={["station", "person"]}
          virtualListProps={{ height: 480, buffer: 10, estimatedSize: 80 }}
          defaultDate="2026-09-22"
          defaultMode="resource-timeline"
          defaultScale="hour"
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
