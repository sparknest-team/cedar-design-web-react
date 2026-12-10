import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";
const initialEvents: SchedulerEvent[] = [
  {
    id: "a",
    title: "站点巡检",
    start: "2026-09-22T09:00:00",
    end: "2026-09-22T12:00:00",
  },
  {
    id: "b",
    title: "设备维护",
    start: "2026-09-22T09:30:00",
    end: "2026-09-22T11:30:00",
  },
  {
    id: "c",
    title: "人员培训",
    start: "2026-09-22T10:00:00",
    end: "2026-09-22T12:30:00",
  },
  {
    id: "e",
    title: "安全检查",
    start: "2026-09-22T09:15:00",
    end: "2026-09-22T11:00:00",
  },
  {
    id: "f",
    title: "临时工单",
    start: "2026-09-22T09:45:00",
    end: "2026-09-22T12:00:00",
  },
  {
    id: "d",
    title: "独立任务",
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
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          重叠卡片按数量等分起点并延伸到最右侧。本例最多直接显示 3
          张，更多日程通过“还有 N
          项”Popover查看。Tab聚焦前置，失焦恢复；单击或Enter打开详情。
        </CAlert>
        <CSpace>
          <CButton
            onClick={() => setLayout(layout === "stack" ? "columns" : "stack")}
          >
            {layout === "stack" ? "切换并排布局" : "切换叠放布局"}
          </CButton>
          <CCheckbox
            checked={readOnly}
            onValueChange={(v) => setReadOnly(v === true)}
          >
            只读查看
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
