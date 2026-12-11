import { useState, useEffect, useRef } from "react";
import type {
  SchedulerBeforeChange,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const resources = [
  { id: "design", label: "Xia Lin · Design" },
  { id: "frontend", label: "Zhou Chen · Frontend" },
  { id: "backend", label: "Ran Xu · Backend" },
];
function createEvents(): SchedulerEvent[] {
  return [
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
}
export default function AsyncChange() {
  const [events, setEvents] = useState<readonly SchedulerEvent[]>(createEvents);
  const [reject, setReject] = useState(false);
  const [accept, setAccept] = useState(true);
  const acceptsUpdates = useRef(true);
  const [outcome, setOutcome] = useState("No action yet");
  const [count, setCount] = useState(0);
  const pending = useRef(new Map<ReturnType<typeof setTimeout>, () => void>());
  function cancelPending() {
    for (const [timer, cancel] of pending.current) {
      clearTimeout(timer);
      cancel();
    }
    pending.current.clear();
  }
  useEffect(() => cancelPending, []);
  const beforeChange: SchedulerBeforeChange = () =>
    new Promise<boolean>((resolve, rejectRequest) => {
      const timer = setTimeout(() => {
        pending.current.delete(timer);
        setCount(pending.current.size);
        if (reject) {
          setReject(false);
          rejectRequest(new Error("Simulate API failure"));
        } else resolve(true);
      }, 600);
      pending.current.set(timer, () => resolve(false));
      setCount(pending.current.size);
    });
  function reset() {
    cancelPending();
    setCount(0);
    setEvents(createEvents());
    setOutcome("Reset");
  }
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section className="scheduler-async-demo">
        <CSpace direction="column" block>
          <CSpace>
            <CCheckbox
              checked={reject}
              onValueChange={(v) => setReject(v === true)}
            >
              Simulate failure on the next save
            </CCheckbox>
            <CCheckbox
              checked={accept}
              onValueChange={(v) => {
                acceptsUpdates.current = v === true;
                setAccept(v === true);
              }}
            >
              Parent accepts updates
            </CCheckbox>
            <CButton onClick={reset}>Reset events</CButton>
          </CSpace>
          <p>
            Local simulation 600ms to save. The failure toggle resets after one
            failed attempt. Canceling or rejecting the change preserves the
            saved value.
          </p>
          <CScheduler
            value={events}
            onValueChange={(next) => {
              if (acceptsUpdates.current) setEvents(next);
            }}
            defaultDate="2026-09-09"
            defaultMode="resource-day"
            resources={resources}
            beforeChange={beforeChange}
            onChange={() =>
              setOutcome(
                acceptsUpdates.current
                  ? "Parent accepted"
                  : "Parent declined the proposal",
              )
            }
            onChangeError={() =>
              setOutcome("Save failed. Original value retained.")
            }
          />
          <p role="status">
            {outcome}; Active requests: {count}
          </p>
          <ul aria-label="Asynchronously submitted event">
            {events.map((event) => (
              <li key={event.id} data-demo-event={event.id}>
                {event.title}: {String(event.start ?? "Unscheduled")} →{" "}
                {String(event.end ?? "Unscheduled")}; Resource:{" "}
                {event.resourceIds?.join(",")}
              </li>
            ))}
          </ul>
        </CSpace>
      </section>
    </CConfigProvider>
  );
}
