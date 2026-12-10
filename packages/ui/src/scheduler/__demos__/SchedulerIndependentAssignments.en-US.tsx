import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { useState } from "react";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler/core";
const dimensions = [
  { id: "station", label: "Station" },
  { id: "person", label: "people" },
];
const resources = [
  { id: "north", label: "North Station", dimensionId: "station" },
  { id: "south", label: "South Station", dimensionId: "station" },
  { id: "lin", label: "Lin", dimensionId: "person", capacity: 1 },
  { id: "chen", label: "Chen", dimensionId: "person", capacity: 1 },
];

const task = { id: "inspection", title: "Joint inspection" };
const assignments: Omit<SchedulerEvent, "title">[] = [
  {
    id: "north-lin",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T10:00:00",
    resourceIds: ["north", "lin"],
    resourceDetails: { lin: { units: 1, role: "Owner" } },
  },
  {
    id: "south-chen",
    start: "2026-09-22T13:00:00",
    end: "2026-09-22T15:00:00",
    resourceIds: ["south", "chen"],
    resourceDetails: { chen: { units: 0.5, role: "Owner" } },
  },
];
const initialEvents = assignments.map((assignment) => ({
  ...assignment,
  id: JSON.stringify([task.id, assignment.id]),
  title: task.title,
  metadata: { taskId: task.id },
}));
export default function SchedulerIndependentAssignments() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          This task has two independent assignments: Lin at North Station
          09:00–10:00, Chen at South Station 13:00–15:00.They share
          metadata.taskId, have independent time and occupancy. Changing one
          allocation leaves the other in place.
        </CAlert>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          resources={resources}
          resourceDimensions={dimensions}
          resourceGroupDimensions={["station", "person"]}
          defaultDate="2026-09-22"
          defaultMode="resource-timeline"
          defaultScale="hour"
          showAssignmentDetails
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
