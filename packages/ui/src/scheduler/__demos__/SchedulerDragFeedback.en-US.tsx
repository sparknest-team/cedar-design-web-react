import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { useState, type CSSProperties } from "react";
import type {
  SchedulerEvent,
  SchedulerResource,
} from "@cedar-design/ui-react/scheduler";
const resources: SchedulerResource[] = [
  { id: "a", label: "Workspace A" },
  { id: "b", label: "Workspace B" },
];
function createEvents(): SchedulerEvent[] {
  return [
    {
      id: "design",
      title: "Prepare proposal",
      description: "Custom card content appears in the drag preview.",
      start: "2026-09-09T09:00:00",
      end: "2026-09-09T10:30:00",
      resourceIds: ["a"],
    },
    {
      id: "review",
      title: "Acceptance check",
      description: "Drag the upper or lower edge.",
      start: "2026-09-09T11:00:00",
      end: "2026-09-09T12:00:00",
      resourceIds: ["b"],
    },
  ];
}
export default function DragFeedback() {
  const [events, setEvents] = useState<readonly SchedulerEvent[]>(createEvents);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section className="scheduler-drag-demo">
        <p>
          Drag the event to preview its new position. Drag the upper or lower
          edge to change the start or end. Press Escape to cancel. Release to
          submit.
        </p>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-09"
          defaultMode="resource-day"
          resources={resources}
          resourceLabel="Workspace"
          startHour={8}
          endHour={16}
          step={15}
          showSidebar={false}
          style={{ "--c-scheduler-max-height": "560px" } as CSSProperties}
          renderEvent={(event) => (
            <>
              <strong>{event.title}</strong>
              <br />
              <span>{event.description}</span>
            </>
          )}
        />
        <CButton onClick={() => setEvents(createEvents())}>
          Reset events
        </CButton>
        <ul aria-label="Submitted event">
          {events.map((event) => (
            <li key={event.id} data-demo-event={event.id}>
              {event.title}: {String(event.start)} → {String(event.end)};
              Resource: {event.resourceIds?.join(", ") || "None"}
            </li>
          ))}
        </ul>
      </section>
    </CConfigProvider>
  );
}
