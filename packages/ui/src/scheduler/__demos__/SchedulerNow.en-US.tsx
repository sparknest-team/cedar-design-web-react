import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { addSchedulerDays } from "@cedar-design/ui-react/scheduler/core";
const resources = [
  { id: "a", label: "On duty today A" },
  { id: "b", label: "On duty today B" },
];

export default function SchedulerNow() {
  const [date, setDate] = useState(() => new Date()),
    [enabled, setEnabled] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          The red line marks local time and updates every 30 seconds. Switch
          between day, week and resource views. The time line disappears on
          future days and does not affect creation or dragging.
        </CAlert>
        <CSpace wrap>
          <CCheckbox
            checked={enabled}
            onValueChange={(v) => setEnabled(v === true)}
          >
            Show current time line
          </CCheckbox>
          <CButton onClick={() => setDate(new Date())}>View today</CButton>
          <CButton onClick={() => setDate(addSchedulerDays(new Date(), 1))}>
            View tomorrow
          </CButton>
        </CSpace>
        <CScheduler
          date={date}
          onDateChange={setDate}
          showNowIndicator={enabled}
          defaultMode="resource-day"
          modes={["day", "week", "resource-day"]}
          startHour={0}
          endHour={24}
          resources={resources}
        />
      </CSpace>
    </CConfigProvider>
  );
}
