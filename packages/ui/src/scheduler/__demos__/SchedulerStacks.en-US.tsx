import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";
const initialEvents: SchedulerEvent[] = [
  {
    id: "a",
    title: "Station inspection",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T12:00:00",
  },
  {
    id: "b",
    title: "Equipment maintenance",
    start: "2026-09-22T09:30:00",
    end: "2026-09-22T11:30:00",
  },
  {
    id: "c",
    title: "Staff training",
    start: "2026-09-22T10:00:00",
    end: "2026-09-22T12:30:00",
  },
  {
    id: "e",
    title: "Safety check",
    start: "2026-09-22T09:15:00",
    end: "2026-09-22T11:00:00",
  },
  {
    id: "f",
    title: "Temporary ticket",
    start: "2026-09-22T09:45:00",
    end: "2026-09-22T12:00:00",
  },
  {
    id: "d",
    title: "Standalone task",
    start: "2026-09-23T13:00:00",
    end: "2026-09-23T14:00:00",
  },
];
export default function SchedulerStacks() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [layout, setLayout] = useState<"stack" | "columns">("stack"),
    [readOnly, setReadOnly] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Overlapping cards start at equal intervals and extend to the right
          edge. The example initially shows up to 3 cards. Additional events
          appear under More N items”Popover View.Tab Bring forward on focus and
          restore on blur. Click or Enter Open details.
        </CAlert>
        <CSpace>
          <CButton
            onClick={() => setLayout(layout === "stack" ? "columns" : "stack")}
          >
            {layout === "stack" ? "Side-by-side layout" : "Stacked layout"}
          </CButton>
          <CCheckbox
            checked={readOnly}
            onValueChange={(v) => setReadOnly(v === true)}
          >
            Read-only view
          </CCheckbox>
        </CSpace>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-22"
          defaultMode="week"
          eventLayout={layout}
          overlapEventLimit={3}
          readOnly={readOnly}
          selectable
          showSidebar={false}
          startHour={8}
          endHour={16}
        />
      </CSpace>
    </CConfigProvider>
  );
}
