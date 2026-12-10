import { useState } from "react";
import type {
  SchedulerEvent,
  SchedulerResource,
  SchedulerEventTemplate,
} from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const devices: SchedulerResource[] = [
  { id: "laser-01", label: "Laser cutter 01" },
  { id: "printer-02", label: "3D Printer 02" },
  { id: "scanner-03", label: "Scanner 03", disabled: true },
];
const tasks: SchedulerEventTemplate[] = [
  {
    title: "Machine sample",
    duration: 90,
    metadata: { taskId: "JOB-201" },
    description: "Schedule machining equipment and confirm materials.",
  },
  {
    title: "Device calibration",
    duration: 30,
    metadata: { taskId: "JOB-202" },
    description: "Record the results after calibration.",
  },
];
const initialEvents: SchedulerEvent[] = [
  {
    id: "run-1",
    title: "Batch A Machining",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T11:00:00",
    resourceIds: ["laser-01"],
    metadata: { taskId: "JOB-100" },
  },
  {
    id: "run-2",
    title: "Joint acceptance (two shared devices)",
    start: "2026-09-09T14:00:00",
    end: "2026-09-09T15:00:00",
    resourceIds: ["laser-01", "printer-02"],
    metadata: { taskId: "JOB-101" },
  },
  {
    id: "maintenance",
    title: "Scheduled downtime",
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
    <CConfigProvider locale={cedarEnUS}>
      <p>
        Shared equipment hours: drag a task from the left and confirm.
        Maintenance blocks new assignments. Conflicting times prevent saving.
      </p>
      <CScheduler
        value={events}
        onValueChange={setEvents}
        resources={devices}
        resourceLabel="Device"
        defaultMode="resource-day"
        defaultDate="2026-09-09"
        allowOverlap={false}
        renderSidebarExtra={({ startDrag, cancelDrag, disabled }) => (
          <>
            <strong>Unscheduled ticket</strong>
            {tasks.map((task) => (
              <CButton
                key={String(task.metadata?.taskId)}
                draggable={!disabled}
                disabled={disabled}
                onDragStart={(event) => startDrag(task, event)}
                onDragEnd={cancelDrag}
              >
                {task.title} · {task.duration} minutes
              </CButton>
            ))}
          </>
        )}
        renderResourceHeader={({ resource, date }) => (
          <>
            <strong>
              {resource?.label ?? date.toLocaleDateString("en-US")}
            </strong>
            {resource && (
              <small>
                {" "}
                ·{" "}
                {resource.disabled ? "Under maintenance" : "Available to book"}
              </small>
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
