import { useRef, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type {
  SchedulerInstance,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import {
  getSchedulerRange,
  getSchedulerResourceLoad,
  schedulerDateKey,
} from "@cedar-design/ui-react/scheduler/core";
const initialEvents: SchedulerEvent[] = [
  {
    id: "sample-a",
    title: "Sample A",
    start: "2026-09-15T09:00:00",
    end: "2026-09-15T11:00:00",
    resourceIds: ["lab"],
  },
  {
    id: "sample-b",
    title: "Sample B",
    start: "2026-09-15T10:00:00",
    end: "2026-09-15T12:00:00",
    resourceIds: ["lab"],
  },
];
function format(date: Date) {
  return (
    schedulerDateKey(date) +
    " " +
    String(date.getHours()).padStart(2, "0") +
    ":" +
    String(date.getMinutes()).padStart(2, "0")
  );
}
export default function SchedulerResourceCapacity() {
  const scheduler = useRef<SchedulerInstance>(null);
  const [capacity, setCapacity] = useState(2);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [result, setResult] = useState("");
  const [range, setRange] = useState(() =>
    getSchedulerRange("2026-09-15", "day"),
  );
  const equipment = { id: "lab", label: "Testing equipment", capacity };
  const load = getSchedulerResourceLoad(events, equipment, range);
  async function addThird() {
    if (events.some((event) => event.id === "sample-c")) {
      setResult("Third order already exists. Undo or reset to try again.");
      return;
    }
    const saved = await scheduler.current?.change({
      type: "create",
      event: {
        id: "sample-c",
        title: "Sample C",
        start: "2026-09-15T10:30:00",
        end: "2026-09-15T11:00:00",
        resourceIds: ["lab"],
      },
    });
    setResult(
      saved
        ? "Third order saved"
        : "Third order exceeds capacity and was not saved.",
    );
  }
  function reset() {
    setEvents(initialEvents);
    setCapacity(2);
    setResult("");
    scheduler.current?.goToDate(new Date(2026, 8, 15));
  }
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          The device can handle two tasks at once. The 09:00–11:00 and
          10:00–12:00 bookings fill its capacity between 10:00 and 11:00. Try
          adding a third booking, then raise the capacity and retry. Reducing
          capacity keeps existing bookings and highlights overbooked times
          below.
        </CAlert>
        <CSpace wrap>
          {[1, 2, 3].map((n) => (
            <CButton key={n} onClick={() => setCapacity(n)}>
              Set capacity to {n}
            </CButton>
          ))}
          <CButton status="primary" onClick={addThird}>
            Try adding a third order
          </CButton>
          <CButton onClick={reset}>Reset capacity example</CButton>
          <CTag>Current capacity: {capacity}</CTag>
          {result && <CTag>{result}</CTag>}
        </CSpace>
        <CSpace direction="column" block>
          {load.map((span) => (
            <CTag
              key={+span.start}
              status={span.exceeded ? "danger" : "success"}
            >
              {format(span.start)}–{format(span.end)}: {span.load}/
              {span.capacity}{" "}
              {span.exceeded ? "Over capacity" : "Within capacity"}
            </CTag>
          ))}
          {!load.length && <CTag>No occupancy in the visible range</CTag>}
        </CSpace>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-15"
          defaultMode="resource-timeline"
          defaultScale="hour"
          resources={[equipment]}
          history
          onRangeChange={setRange}
          renderResourceHeader={({ resource }) => (
            <CSpace>
              <span>{resource?.label}</span>
              <CTag>Capacity {resource?.capacity}</CTag>
            </CSpace>
          )}
        />
      </CSpace>
    </CConfigProvider>
  );
}
