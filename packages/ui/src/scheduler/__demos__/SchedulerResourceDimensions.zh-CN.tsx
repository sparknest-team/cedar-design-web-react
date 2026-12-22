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
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          一条任务同时关联站和人。左侧同一维度可多选，站与人之间组合筛选；上方“展示维度”切换资源行。打开任务详情可分别修改站和人，其他维度的关联会保留。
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
            aria-label="展示维度"
            value={axis}
            options={[
              { label: "按站展示", value: "station" },
              { label: "按人展示", value: "person" },
            ]}
            onValueChange={(next) => setAxis(String(next))}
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
