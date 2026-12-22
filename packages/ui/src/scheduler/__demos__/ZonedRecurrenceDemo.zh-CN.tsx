import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { useState } from "react";
import {
  expandSchedulerRRule,
  formatSchedulerZonedDate,
} from "@cedar-design/ui-react/scheduler/adapters";
const events = expandSchedulerRRule(
  {
    event: {
      id: "ny",
      title: "纽约例会",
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
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          每周一纽约时间 09:00，跨越夏令时切换后 UTC 时间会变化。RRULE
          由独立适配器解析，结果保留真实时间点；议程卡片同时展示所选时区时间。
        </CAlert>
        <CSpace wrap align="center">
          <CRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="展示时区"
            value={zone}
            options={[
              { label: "纽约时间", value: "America/New_York" },
              { label: "上海时间", value: "Asia/Shanghai" },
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
