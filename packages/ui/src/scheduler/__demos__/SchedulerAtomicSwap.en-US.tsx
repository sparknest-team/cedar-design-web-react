import { useState, useRef } from "react";
import type {
  SchedulerEvent,
  SchedulerInstance,
} from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const resources = [{ id: "room", label: "Meeting room A" }];
const initialEvents: SchedulerEvent[] = [
  {
    id: "a",
    title: "Product review",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T10:00:00",
    resourceIds: ["room"],
  },
  {
    id: "b",
    title: "Technical review",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T11:00:00",
    resourceIds: ["room"],
  },
];
export default function SchedulerAtomicSwap() {
  const scheduler = useRef<SchedulerInstance>(null);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const first = events.find((event) => event.id === "a");
  const second = events.find((event) => event.id === "b");
  async function swap() {
    if (!first || !second) return;
    await scheduler.current?.transaction([
      {
        type: "move",
        event: { ...first, start: second.start, end: second.end },
      },
      {
        type: "move",
        event: { ...second, start: first.start, end: first.end },
      },
    ]);
  }
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Room bookings cannot overlap. Swap two events in a single transaction.
          Both changes apply only if the final schedule is valid.
        </CAlert>
        <CButton onClick={swap} disabled={!first || !second}>
          Swap meeting times
        </CButton>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-09"
          defaultMode="resource-day"
          resources={resources}
          allowOverlap={false}
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
