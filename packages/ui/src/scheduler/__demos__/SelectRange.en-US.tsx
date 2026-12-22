import { useState } from "react";
import type {
  SchedulerEvent,
  SchedulerMode,
} from "@cedar-design/ui-react/scheduler";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
const samples: SchedulerEvent[] = Array.from({ length: 5 }, (_, i) => ({
  id: `sample${i}`,
  title: `Task ${i + 1}`,
  start: `2026-09-22T${String(i + 9).padStart(2, "0")}:00:00`,
  end: `2026-09-22T${String(i + 10).padStart(2, "0")}:00:00`,
}));
export default function SelectRange() {
  const [mode, setMode] = useState<SchedulerMode>("week");
  const [events, setEvents] = useState<readonly SchedulerEvent[]>(samples);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Drag an empty week-view slot in either direction to create an event.
          Grid: 60 minutes. Pointer snap interval: 15 minutes. Click to create
          with a default of 45 minutes. Each day in month view initially shows 2
          items. Click More events”.
        </CAlert>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Calendar view"
          value={mode}
          options={[
            { label: "Drag to schedule", value: "week" },
            { label: "View more calendar events", value: "month" },
          ]}
          onValueChange={(next) => {
            if (next === "week" || next === "month") setMode(next);
          }}
        />
        <CScheduler
          value={events}
          onValueChange={setEvents}
          mode={mode}
          onModeChange={setMode}
          defaultDate="2026-09-22"
          slotDuration={60}
          snapDuration={15}
          defaultDuration={45}
          monthEventLimit={2}
          dragToCreate
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
