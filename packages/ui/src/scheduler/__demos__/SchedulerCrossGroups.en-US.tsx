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
export default function SchedulerCrossGroups() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [filters, setFilters] = useState<SchedulerResourceFilters>({});
  const [groups, setGroups] = useState(["station", "person"]);
  const matching = filterSchedulerEventsByResources(events, resources, filters);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Group people by station or stations by person. Joint inspections
          appear on both rows but share one record. Drag to change time and
          resources. Click an empty row to create a linked task.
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
            aria-label="Grouping order"
            value={groups[0] === "person" ? "person" : "station"}
            options={[
              { label: "Station → people", value: "station" },
              { label: "people → Station", value: "person" },
            ]}
            onValueChange={(next) =>
              setGroups(next === "person" ? ["person", "station"] : ["station", "person"])
            }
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
          resourceGroupDimensions={groups}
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
