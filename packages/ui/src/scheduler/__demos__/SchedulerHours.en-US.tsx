import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";

const rooms = [
  { id: "room-a", label: "Meeting room A" },
  { id: "room-b", label: "Meeting room B" },
];
const roomHours = [
  { daysOfWeek: [1, 2, 3, 4, 5], startMinute: 540, endMinute: 720 },
  { daysOfWeek: [1, 2, 3, 4, 5], startMinute: 780, endMinute: 1080 },
];
const meetings: SchedulerEvent[] = [
  {
    id: "meeting",
    title: "Product review",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T11:00:00",
    resourceIds: ["room-a"],
  },
];
const resources = [
  { id: "lin", label: "Lin" },
  { id: "chen", label: "Chen" },
  { id: "device", label: "Device" },
];
const weekdayHours = [
  { daysOfWeek: [1, 2, 3, 4, 5], startMinute: 540, endMinute: 1080 },
];
const overrides = [
  { date: "2026-09-12", intervals: [{ startMinute: 540, endMinute: 720 }] },
  {
    date: "2026-09-12",
    resourceIds: ["lin"],
    intervals: [
      { startMinute: 600, endMinute: 720 },
      { startMinute: 780, endMinute: 900 },
    ],
  },
  { date: "2026-09-12", resourceIds: ["device"], intervals: [] },
  { date: "2026-09-30", intervals: [{ startMinute: 540, endMinute: 720 }] },
];
const assignments: SchedulerEvent[] = [
  {
    id: "makeup",
    title: "Make-up day collaboration",
    start: "2026-09-12T10:00:00",
    end: "2026-09-12T11:00:00",
    resourceIds: ["lin", "chen"],
  },
];
export default function SchedulerHours() {
  const [enabled, setEnabled] = useState(true);
  const [roomEvents, setRoomEvents] =
    useState<readonly SchedulerEvent[]>(meetings);
  const [teamEvents, setTeamEvents] =
    useState<readonly SchedulerEvent[]>(assignments);
  const headingStyle = { margin: "0 0 12px", fontSize: 14 };
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 24, minWidth: 0, maxWidth: "100%" }}>
        <section data-comparison-scene="working-hours" style={{ minWidth: 0 }}>
          <h4 style={headingStyle}>working hours</h4>
          <CSpace direction="column" block>
            <CAlert>
              Meeting room workdays 09:00–12:00, 13:00–18:00 available. Gray
              slots mark lunch and nonworking hours. Creating, moving or editing
              checks the whole duration.
            </CAlert>
            <CScheduler
              value={roomEvents}
              onValueChange={setRoomEvents}
              defaultDate="2026-09-09"
              defaultMode="resource-day"
              resourceLabel="Meeting room"
              resources={rooms}
              workingHours={roomHours}
              allowOverlap={false}
            />
          </CSpace>
        </section>
        <section
          data-comparison-scene="date-working-hours"
          style={{ minWidth: 0 }}
        >
          <h4 style={headingStyle}>date working hours</h4>
          <CSpace direction="column" block>
            <CAlert>
              Simulated Saturday workday: shared hours 09:00–12:00; Reassign Lin
              to 10:00–12:00, 13:00–15:00; The device is closed all day. Turn
              this off to restore weekday hours. Existing tasks are retained and
              revalidated on save.
            </CAlert>
            <CCheckbox
              checked={enabled}
              onValueChange={(v) => setEnabled(v === true)}
            >
              Enable date-specific time slots
            </CCheckbox>
            <CScheduler
              value={teamEvents}
              onValueChange={setTeamEvents}
              defaultDate="2026-09-12"
              defaultMode="resource-day"
              resources={resources}
              workingHours={weekdayHours}
              dateWorkingHours={enabled ? overrides : []}
            />
          </CSpace>
        </section>
      </div>
    </CConfigProvider>
  );
}
