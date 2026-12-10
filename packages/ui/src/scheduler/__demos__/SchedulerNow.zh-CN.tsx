import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { addSchedulerDays } from "@cedar-design/ui-react/scheduler/core";
const resources = [
  { id: "a", label: "今日值班 A" },
  { id: "b", label: "今日值班 B" },
];

export default function SchedulerNow() {
  const [date, setDate] = useState(() => new Date()),
    [enabled, setEnabled] = useState(true);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          红线标出当前本地时间，每 30
          秒刷新。可以切换日、周和资源日程；日和资源日程查看明天时红线消失。标线不影响新建和拖动。
        </CAlert>
        <CSpace wrap>
          <CCheckbox
            checked={enabled}
            onValueChange={(v) => setEnabled(v === true)}
          >
            显示现在时间线
          </CCheckbox>
          <CButton onClick={() => setDate(new Date())}>查看今天</CButton>
          <CButton onClick={() => setDate(addSchedulerDays(new Date(), 1))}>
            查看明天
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
