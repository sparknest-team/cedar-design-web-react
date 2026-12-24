import { useState } from "react";
import {
  filterSchedulerEventsByResources,
  type SchedulerResourceFilters,
  type SchedulerResource,
  type SchedulerEvent,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const dimensions = [
  { id: "station", label: "Station" },
  { id: "person", label: "people" },
];
const resources: SchedulerResource[] = [
  {
    id: "station:north",
    label: "North Station",
    dimensionId: "station",
    capacity: 2,
  },
  {
    id: "station:south",
    label: "South Station",
    dimensionId: "station",
    capacity: 2,
  },
  { id: "person:lin", label: "Lin", dimensionId: "person", capacity: 1 },
  { id: "person:chen", label: "Chen", dimensionId: "person", capacity: 1 },
];

const initialEvents: SchedulerEvent[] = [
  {
    id: "north-lin",
    title: "North Station inspection",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T10:00:00",
    resourceIds: ["station:north", "person:lin"],
  },
  {
    id: "north-chen",
    title: "North Station maintenance",
    start: "2026-09-22T10:00:00",
    end: "2026-09-22T11:00:00",
    resourceIds: ["station:north", "person:chen"],
  },
  {
    id: "south-lin",
    title: "South Station inspection",
    start: "2026-09-22T11:00:00",
    end: "2026-09-22T12:00:00",
    resourceIds: ["station:south", "person:lin"],
  },
  {
    id: "south-chen",
    title: "South Station maintenance",
    start: "2026-09-22T13:00:00",
    end: "2026-09-22T14:00:00",
    resourceIds: ["station:south", "person:chen"],
  },
  {
    id: "joint",
    title: "North Station joint inspection",
    start: "2026-09-22T14:00:00",
    end: "2026-09-22T15:00:00",
    resourceIds: ["station:north", "person:lin", "person:chen"],
  },
];
export default function SchedulerResourceDimensions() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [filters, setFilters] = useState<SchedulerResourceFilters>({
    station: ["station:north"],
    person: ["person:lin"],
  });
  const [axis, setAxis] = useState("station");
  const matching = filterSchedulerEventsByResources(events, resources, filters);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          A task links a station and a person. Filter by multiple stations or
          people and switch the row dimension above. Edit either link in the
          task details.
        </CAlert>
        <CSpace wrap align="center">
          <CButton
            size="sm"
            onClick={() =>
              setFilters({ station: ["station:north"], person: ["person:lin"] })
            }
          >
            North Station + Lin
          </CButton>
          <CButton
            size="sm"
            onClick={() =>
              setFilters({
                station: ["station:north", "station:south"],
                person: ["person:chen"],
              })
            }
          >
            Both stations + Chen
          </CButton>
          <CButton size="sm" onClick={() => setFilters({})}>
            Clear dimension filter
          </CButton>
          <CRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="Display dimension"
            value={axis}
            options={[
              { label: "Group by station", value: "station" },
              { label: "Group by person", value: "person" },
            ]}
            onValueChange={(next) => setAxis(String(next))}
          />
          <CTag>
            Match {matching.length} / {events.length} tasks
          </CTag>
        </CSpace>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          resourceFilters={filters}
          onResourceFiltersChange={setFilters}
          resourceDimension={axis}
          onResourceDimensionChange={setAxis}
          defaultDate="2026-09-22"
          defaultMode="resource-timeline"
          defaultScale="hour"
          resources={resources}
          resourceDimensions={dimensions}
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
