import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { useState } from "react";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler/core";
const dimensions = [
  { id: "station", label: "站" },
  { id: "person", label: "人" },
];
const resources = [
  { id: "north", label: "北站", dimensionId: "station" },
  { id: "south", label: "南站", dimensionId: "station" },
  { id: "lin", label: "小林", dimensionId: "person", capacity: 1 },
  { id: "chen", label: "小陈", dimensionId: "person", capacity: 1 },
];

const task = { id: "inspection", title: "联合巡检" };
const assignments: Omit<SchedulerEvent, "title">[] = [
  {
    id: "north-lin",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T10:00:00",
    resourceIds: ["north", "lin"],
    resourceDetails: { lin: { units: 1, role: "负责" } },
  },
  {
    id: "south-chen",
    start: "2026-09-22T13:00:00",
    end: "2026-09-22T15:00:00",
    resourceIds: ["south", "chen"],
    resourceDetails: { chen: { units: 0.5, role: "负责" } },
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
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          同一业务任务有两个独立分配：北站小林 09:00–10:00、南站小陈
          13:00–15:00。它们共用
          metadata.taskId，各自拥有时间与占用量；修改一个分配不会移动另一个。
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
