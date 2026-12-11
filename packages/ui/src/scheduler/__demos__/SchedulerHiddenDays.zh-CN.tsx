import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";
const initialEvents: SchedulerEvent[] = [
  {
    id: "cross-weekend",
    title: "跨周末项目",
    start: "2026-09-18",
    end: "2026-09-22",
    allDay: true,
  },
  {
    id: "weekend",
    title: "周末值班",
    start: "2026-09-19T10:00:00",
    end: "2026-09-19T11:00:00",
  },
  {
    id: "wednesday",
    title: "周三评审",
    start: "2026-09-16T14:00:00",
    end: "2026-09-16T15:00:00",
  },
];
export default function SchedulerHiddenDays() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [weekends, setWeekends] = useState(true),
    [wednesday, setWednesday] = useState(false);
  const hidden = [...(weekends ? [0, 6] : []), ...(wednesday ? [3] : [])];
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          隐藏日期只影响展示，原日程仍保留，并参与容量和冲突校验。跨周末任务会出现在周五及下周一；拖动到周一会按周一的实际日期保存。可切换周、月和议程检查同一份数据。
        </CAlert>
        <CSpace wrap>
          <CCheckbox
            checked={weekends}
            onValueChange={(v) => setWeekends(v === true)}
          >
            隐藏周末
          </CCheckbox>
          <CCheckbox
            checked={wednesday}
            onValueChange={(v) => setWednesday(v === true)}
          >
            隐藏周三
          </CCheckbox>
          <CTag>完整数据：{events.length} 条</CTag>
        </CSpace>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-18"
          defaultMode="month"
          modes={["week", "month", "agenda"]}
          hiddenDays={hidden}
          firstDayOfWeek={0}
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
