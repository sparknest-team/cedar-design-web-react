import { useState } from "react";
import type {
  SchedulerEvent,
  SchedulerResource,
  SchedulerEventTemplate,
} from "@cedar-design/ui-react/scheduler";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const devices: SchedulerResource[] = [
  { id: "laser-01", label: "激光切割机 01" },
  { id: "printer-02", label: "3D 打印机 02" },
  { id: "scanner-03", label: "扫描仪 03", disabled: true },
];
const tasks: SchedulerEventTemplate[] = [
  {
    title: "样件加工",
    duration: 90,
    metadata: { taskId: "JOB-201" },
    description: "安排加工设备并确认材料",
  },
  {
    title: "设备校准",
    duration: 30,
    metadata: { taskId: "JOB-202" },
    description: "校准完成后记录结果",
  },
];
const initialEvents: SchedulerEvent[] = [
  {
    id: "run-1",
    title: "批次 A 加工",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T11:00:00",
    resourceIds: ["laser-01"],
    metadata: { taskId: "JOB-100" },
  },
  {
    id: "run-2",
    title: "联合验收（共用两台设备）",
    start: "2026-09-09T14:00:00",
    end: "2026-09-09T15:00:00",
    resourceIds: ["laser-01", "printer-02"],
    metadata: { taskId: "JOB-101" },
  },
  {
    id: "maintenance",
    title: "停机维护",
    start: "2026-09-09",
    end: "2026-09-10",
    allDay: true,
    resourceIds: ["scanner-03"],
    readonly: true,
  },
];
export default function EquipmentSchedule() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <p>
        设备共享使用时段：拖入左侧任务后确认排期；维护中的设备禁止新增分配，同一设备的时间冲突会阻止保存。
      </p>
      <CScheduler
        value={events}
        onValueChange={setEvents}
        resources={devices}
        resourceLabel="设备"
        defaultMode="resource-day"
        defaultDate="2026-09-09"
        allowOverlap={false}
        renderSidebarExtra={({ startDrag, cancelDrag, disabled }) => (
          <>
            <strong>待安排工单</strong>
            {tasks.map((task) => (
              <CButton
                key={String(task.metadata?.taskId)}
                draggable={!disabled}
                disabled={disabled}
                onDragStart={(event) => startDrag(task, event)}
                onDragEnd={cancelDrag}
              >
                {task.title} · {task.duration} 分钟
              </CButton>
            ))}
          </>
        )}
        renderResourceHeader={({ resource, date }) => (
          <>
            <strong>
              {resource?.label ?? date.toLocaleDateString("zh-CN")}
            </strong>
            {resource && (
              <small> · {resource.disabled ? "维护中" : "可预约"}</small>
            )}
          </>
        )}
        renderEvent={(event) => (
          <>
            <strong>{event.title}</strong>
            {typeof event.metadata?.taskId === "string" && (
              <span> · {event.metadata.taskId}</span>
            )}
          </>
        )}
      />
    </CConfigProvider>
  );
}
