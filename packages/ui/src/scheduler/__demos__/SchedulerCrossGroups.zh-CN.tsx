import { useState } from "react";
import {
  filterSchedulerEventsByResources,
  type SchedulerResourceFilters,
  type SchedulerResource,
  type SchedulerEvent,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const dimensions = [
  { id: "station", label: "站" },
  { id: "person", label: "人" },
];
const resources: SchedulerResource[] = [
  { id: "station:north", label: "北站", dimensionId: "station", capacity: 2 },
  { id: "station:south", label: "南站", dimensionId: "station", capacity: 2 },
  { id: "person:lin", label: "小林", dimensionId: "person", capacity: 1 },
  { id: "person:chen", label: "小陈", dimensionId: "person", capacity: 1 },
];

const initialEvents: SchedulerEvent[] = [
  {
    id: "north-lin",
    title: "北站巡检",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T10:00:00",
    resourceIds: ["station:north", "person:lin"],
  },
  {
    id: "north-chen",
    title: "北站检修",
    start: "2026-09-22T10:00:00",
    end: "2026-09-22T11:00:00",
    resourceIds: ["station:north", "person:chen"],
  },
  {
    id: "south-lin",
    title: "南站巡检",
    start: "2026-09-22T11:00:00",
    end: "2026-09-22T12:00:00",
    resourceIds: ["station:south", "person:lin"],
  },
  {
    id: "south-chen",
    title: "南站检修",
    start: "2026-09-22T13:00:00",
    end: "2026-09-22T14:00:00",
    resourceIds: ["station:south", "person:chen"],
  },
  {
    id: "joint",
    title: "北站联合验收",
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
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          按站展开人员，也可切换为按人展开站。联合验收在两个人员行显示，但数据只有一条；拖动会修改整条任务的时间和对应资源。点击空白行可创建同时关联站与人的任务。
        </CAlert>
        <CSpace wrap align="center">
          <CButton
            size="sm"
            onClick={() =>
              setFilters({ station: ["station:north"], person: ["person:lin"] })
            }
          >
            北站 + 小林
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
            两站 + 小陈
          </CButton>
          <CButton size="sm" onClick={() => setFilters({})}>清空维度筛选</CButton>
          <CRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="分组顺序"
            value={groups[0] === "person" ? "person" : "station"}
            options={[
              { label: "站 → 人", value: "station" },
              { label: "人 → 站", value: "person" },
            ]}
            onValueChange={(next) =>
              setGroups(next === "person" ? ["person", "station"] : ["station", "person"])
            }
          />
          <CTag>
            匹配 {matching.length} / {events.length} 条任务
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
