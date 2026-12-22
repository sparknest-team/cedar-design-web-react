import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { useState } from "react";
import {
  expandSchedulerRRule,
  formatSchedulerZonedDate,
} from "@cedar-design/ui-react/scheduler/adapters";
const events = expandSchedulerRRule(
  {
    event: {
      id: "ny",
      title: "New York meeting",
      start: "2026-03-02T14:00:00Z",
      end: "2026-03-02T15:00:00Z",
    },
    timeZone: "America/New_York",
    rule: "FREQ=WEEKLY;BYDAY=MO;COUNT=4",
  },
  { start: new Date("2026-03-01"), end: new Date("2026-04-01") },
);
export default function ZonedRecurrenceDemo() {
  const [zone, setZone] = useState("America/New_York");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Every Monday in New York at 09:00, After a daylight saving transition
          UTC Time may change.RRULE is parsed by an adapter. The result retains
          the actual instant, and agenda cards also show the selected local
          time.
        </CAlert>
        <CSpace wrap align="center">
          <CRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="Display time zone"
            value={zone}
            options={[
              { label: "New York time", value: "America/New_York" },
              { label: "Shanghai time", value: "Asia/Shanghai" },
            ]}
            onValueChange={(next) => setZone(String(next))}
          />
          <CTag>{zone}</CTag>
        </CSpace>
        <CScheduler
          value={events}
          defaultDate="2026-03-09"
          defaultMode="agenda"
          readOnly
          renderEvent={(event) => (
            <>
              {event.title} ·{" "}
              {event.start != null &&
                formatSchedulerZonedDate(event.start, zone)}
            </>
          )}
        />
      </CSpace>
    </CConfigProvider>
  );
}
