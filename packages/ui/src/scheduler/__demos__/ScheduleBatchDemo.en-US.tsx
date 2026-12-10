import { useRef, useState } from "react";
import type {
  SchedulerBeforeTransaction,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const resources = [
  { id: "design", label: "Xia Lin · Design" },
  { id: "frontend", label: "Zhou Chen · Frontend" },
  { id: "backend", label: "Ran Xu · Backend" },
];
const initialEvents: SchedulerEvent[] = [
  {
    id: "review",
    title: "Home page design review",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T10:30:00",
    resourceIds: ["design", "frontend"],
    description:
      "Shared event. Moving it changes the time for all participants.",
  },
  {
    id: "api",
    title: "API integration",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T12:00:00",
    resourceIds: ["frontend", "backend"],
  },
  {
    id: "research",
    title: "User interview",
    start: "2026-09-10T14:00:00",
    end: "2026-09-10T16:00:00",
    resourceIds: ["design"],
  },
  {
    id: "release",
    title: "Release window",
    start: "2026-09-11",
    end: "2026-09-12",
    allDay: true,
    resourceIds: ["frontend", "backend"],
  },
  {
    id: "todo",
    title: "Improve empty-state interactions",
    resourceIds: ["design"],
  },
];
export default function BatchSchedule() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [selected, setSelected] = useState<string[]>([]);
  const [reject, setReject] = useState(false);
  const rejectSave = useRef(false);
  const [status, setStatus] = useState("Not submitted");
  const persist: SchedulerBeforeTransaction = async (context) => {
    setStatus(`Submitting ${context.changes.length} changes…`);
    await new Promise((resolve) => setTimeout(resolve, 350));
    if (rejectSave.current) {
      setStatus("Batch save failed. Events and history are retained.");
      throw new Error("Demo rejected");
    }
    setStatus(
      `Committed value ${context.changes.length} changes (${context.action === "undo" ? "Undo" : context.action === "redo" ? "Redo" : "Edit"})`,
    );
  };
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Enable multiple selection and click event cards to move them one day
          forward, add resources or delete them. Shared events count once across
          resources. Undo and redo use the save API.
        </CAlert>
        <CCheckbox
          checked={reject}
          onValueChange={(v) => {
            rejectSave.current = v === true;
            setReject(v === true);
          }}
        >
          Fail entire batch save
        </CCheckbox>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          selectedKeys={selected}
          onSelectedKeysChange={setSelected}
          defaultDate="2026-09-09"
          defaultMode="resource-timeline"
          resources={resources}
          selectable
          history
          beforeTransaction={persist}
        />
        <CTag>{status}</CTag>
      </CSpace>
    </CConfigProvider>
  );
}
