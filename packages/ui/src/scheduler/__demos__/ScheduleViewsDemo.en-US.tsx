import { useState } from "react";

const shifts = [{ id: "inspect", title: "Morning inspection", start: "2026-06-09T08:00", end: "2026-06-09T09:00", resourceIds: ["dock"] }];
const resources = [{ id: "dock", label: "Receiving dock" }];

export default function ShiftCalendar() {
  const [selected, setSelected] = useState("");
  return <>
    <CScheduler defaultDate="2026-06-09" defaultMode="agenda" value={shifts} resources={resources}
      renderToolbarExtra={({ date }) => <time>{date.toLocaleDateString("en-US")}</time>}
      readOnly onEventClick={event => setSelected(event.title)} />
    <output>{selected}</output>
  </>;
}
