import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";

const equipment = [
  { id: "a", label: "设备 A" },
  { id: "b", label: "设备 B" },
];
const ranges = [
  {
    id: "maintenance-a",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T12:00:00",
    resourceIds: ["a"],
    label: "设备 A 定期维护",
  },
];
const initialEvents: SchedulerEvent[] = [
  {
    id: "inspection",
    title: "样品检测",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T10:00:00",
    resourceIds: ["a"],
  },
];

export default function SchedulerMaintenance() {
  const [maintenance, setMaintenance] = useState(true);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          设备 A 在 10:00–12:00 维护，设备 B
          不受影响。可关闭维护规则，对比可用时段及拖动保存结果。
        </CAlert>
        <CCheckbox
          checked={maintenance}
          onValueChange={(v) => setMaintenance(v === true)}
        >
          启用设备 A 维护时段
        </CCheckbox>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-09"
          defaultMode="resource-timeline"
          defaultScale="hour"
          resourceLabel="设备"
          resources={equipment}
          disabledRanges={maintenance ? ranges : []}
        />
      </CSpace>
    </CConfigProvider>
  );
}
