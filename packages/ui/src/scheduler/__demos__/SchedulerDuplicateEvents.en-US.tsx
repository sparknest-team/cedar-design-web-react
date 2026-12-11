import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { useRef, useState } from "react";
import type {
  SchedulerEvent,
  SchedulerInstance,
} from "@cedar-design/ui-react/scheduler";
const resources = [{ id: "room", label: "Collaboration room", capacity: 2 }];
const initialEvents: SchedulerEvent[] = [
  {
    id: "review",
    title: "Design review",
    start: "2026-09-16T10:00:00",
    end: "2026-09-16T11:00:00",
    resourceIds: ["room"],
    description: "Discuss the proposal and assign tasks.",
    metadata: { taskId: "design" },
  },
  {
    id: "all-day",
    title: "Documentation day",
    start: "2026-09-17",
    end: "2026-09-18",
    allDay: true,
  },
  {
    id: "backlog",
    title: "Pending user interview",
    description: "Confirm participants before scheduling.",
  },
];
export default function DuplicateEvents() {
  const scheduler = useRef<SchedulerInstance>(null);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [reject, setReject] = useState(false);
  async function persist() {
    if (reject) setReject(false);
    await new Promise((resolve) => setTimeout(resolve, 200));
    if (reject) throw new Error("Simulated save failure");
  }
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Duplicate an event from its details or the buttons below. The copy
          uses saved data and receives a new ID. Adjust its time and people
          before saving. Cancel discards it. Room capacity: 2, Try a third
          simultaneous booking to see it blocked.
        </CAlert>
        <CSpace wrap>
          <CButton onClick={() => scheduler.current?.duplicateEvent("review")}>
            Duplicate review meeting
          </CButton>
          <CButton onClick={() => scheduler.current?.duplicateEvent("all-day")}>
            Duplicate all-day task
          </CButton>
          <CButton onClick={() => scheduler.current?.duplicateEvent("backlog")}>
            Duplicate unscheduled task
          </CButton>
          <CCheckbox
            checked={reject}
            onValueChange={(v) => setReject(v === true)}
          >
            Fail the next duplicate save
          </CCheckbox>
          <CTag>Saved {events.length} events</CTag>
        </CSpace>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          resources={resources}
          defaultDate="2026-09-16"
          defaultMode="week"
          history
          beforeTransaction={persist}
        />
      </CSpace>
    </CConfigProvider>
  );
}
