import { useState } from "react";
import { useSchedulerDataSource, type SchedulerRequestEvents } from "@cedar-design/ui-react";
import { schedulerDate } from "@cedar-design/ui-react/scheduler/core";

const range = { start: schedulerDate("2026-09-09"), end: schedulerDate("2026-09-10") };
const shifts = [
  { id: "inspection", title: "上午巡检", start: "2026-09-09T08:00", end: "2026-09-09T09:00", resourceIds: ["west"] },
  { id: "service", title: "设备维护", start: "2026-09-09T09:00", end: "2026-09-09T10:00", resourceIds: ["east"] },
];
const requestEvents: SchedulerRequestEvents = ({ resourceIds }) =>
  shifts.filter(shift => resourceIds.includes(shift.resourceIds[0]));

export default function AreaRoster() {
  const [area, setArea] = useState("west");
  const { events, loading } = useSchedulerDataSource({ range, resourceIds: [area], requestEvents });
  return <section>
    <button type="button" onClick={() => setArea(area === "west" ? "east" : "west")}>切换区域</button>
    <h3>{area === "west" ? "西区" : "东区"}</h3>
    <ul aria-busy={loading}>{events.map(shift => <li key={shift.id}>{shift.title}</li>)}</ul>
  </section>;
}
