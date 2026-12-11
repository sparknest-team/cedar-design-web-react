import { useState } from "react";
import type {
  SchedulerEvent,
  SchedulerDependency,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const resources = [{ id: "team", label: "Assigned team", capacity: 1 }];
const dependencies: SchedulerDependency[] = [
  { id: "prepare-run", fromId: "prepare", toId: "run" },
  { id: "run-accept", fromId: "run", toId: "accept" },
];
const initialEvents: SchedulerEvent[] = [
  {
    id: "prepare",
    title: "Ready",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T10:00:00",
    resourceIds: ["team"],
  },
  {
    id: "run",
    title: "Run",
    start: "2026-09-22T10:00:00",
    end: "2026-09-22T12:00:00",
    resourceIds: ["team"],
  },
  {
    id: "accept",
    title: "Acceptance milestone",
    start: "2026-09-22T12:00:00",
    end: "2026-09-22T12:00:00",
    milestone: true,
    resourceIds: ["team"],
  },
];
export default function AdvancedPlanning() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Ready → Run → Dependencies appear on the timeline. A dependent task
          cannot start before preparation finishes. Milestones start and end
          together and consume no capacity. Zoom keeps the viewport center
          fixed.
        </CAlert>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-22"
          defaultMode="resource-timeline"
          defaultScale="hour"
          resources={resources}
          dependencies={dependencies}
          showResourceLoad
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
