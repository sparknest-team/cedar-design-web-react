import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type {
  SchedulerEvent,
  SchedulerResource,
  SchedulerResourceFilters,
} from "@cedar-design/ui-react/scheduler/core";
const dimensions = [
  { id: "station", label: "站" },
  { id: "person", label: "人" },
];
const resources: SchedulerResource[] = [
  ...Array.from({ length: 100 }, (_, i) => ({
    id: `s${i}`,
    label: `站点 ${String(i + 1).padStart(3, "0")}`,
    dimensionId: "station",
  })),
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `p${i}`,
    label: `人员 ${String(i + 1).padStart(3, "0")}`,
    dimensionId: "person",
  })),
];

const initialEvents: SchedulerEvent[] = Array.from({ length: 100 }, (_, i) => ({
  id: `task${i}`,
  title: `巡检 ${String(i + 1).padStart(3, "0")}`,
  start: "2026-09-22T09:00:00",
  end: "2026-09-22T10:00:00",
  resourceIds: [`s${i}`, `p${i % 20}`],
}));
export default function VirtualScheduleDemo() {
  const [events, setEvents] =
      useState<readonly SchedulerEvent[]>(initialEvents),
    [filters, setFilters] = useState<SchedulerResourceFilters>({});
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          100 个站 × 20 位人员，共 2000
          个组合行。滚动时只挂载附近的行；点击空白格新建，或在当前可见行之间拖动任务。编辑后保留滚动位置；拖到边缘可自动滚动到其他组合行。
        </CAlert>
        <CSpace wrap>
          <CButton onClick={() => setFilters({})}>全部 2000 行</CButton>
          <CButton onClick={() => setFilters({ station: ["s0", "s1", "s2"] })}>
            前 3 个站
          </CButton>
          <CButton onClick={() => setFilters({ person: ["p0"] })}>
            仅人员 001
          </CButton>
          <CTag>{events.length} 条日程</CTag>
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
