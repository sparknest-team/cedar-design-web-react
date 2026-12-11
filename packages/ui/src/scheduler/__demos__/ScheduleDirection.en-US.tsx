import { useState } from "react";

const resources = [{ id: "dock", label: "Loading dock" }];
const events = [{ id: "pickup", title: "Pickup shift", start: "2026-09-09T09:00:00", end: "2026-09-09T10:00:00", resourceIds: ["dock"] }];

export default function ScheduleDirectionExample() {
  const [rtl, setRtl] = useState(false);
  return <section>
    <button type="button" onClick={() => setRtl(current => !current)}>Switch scheduler direction</button>
    <CConfigProvider dir={rtl ? "rtl" : "ltr"}>
      <CScheduler defaultDate="2026-09-09" defaultMode="resource-timeline" defaultScale="hour"
        defaultValue={events} resources={resources} showSidebar={false}
        virtualListProps={{ height: 140, buffer: 1 }} />
    </CConfigProvider>
  </section>;
}
