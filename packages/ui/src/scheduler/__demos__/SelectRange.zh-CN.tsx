import { useState } from "react";
import type {
  SchedulerEvent,
  SchedulerMode,
} from "@cedar-design/ui-react/scheduler";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const samples: SchedulerEvent[] = Array.from({ length: 5 }, (_, i) => ({
  id: `sample${i}`,
  title: `任务 ${i + 1}`,
  start: `2026-09-22T${String(i + 9).padStart(2, "0")}:00:00`,
  end: `2026-09-22T${String(i + 10).padStart(2, "0")}:00:00`,
}));
export default function SelectRange() {
  const [mode, setMode] = useState<SchedulerMode>("week");
  const [events, setEvents] = useState<readonly SchedulerEvent[]>(samples);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          周视图空白处拖选创建，支持向上拖选；网格 60 分钟，指针吸附 15
          分钟，单击新建默认 45 分钟。月视图每天先显示 2 条，可点击“更多日程”。
        </CAlert>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="日历视图"
          value={mode}
          options={[
            { label: "拖选排期", value: "week" },
            { label: "查看月历更多日程", value: "month" },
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
