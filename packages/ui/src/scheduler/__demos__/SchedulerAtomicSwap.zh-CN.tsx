import { useState, useRef } from "react";
import type {
  SchedulerEvent,
  SchedulerInstance,
} from "@cedar-design/ui-react/scheduler";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const resources = [{ id: "room", label: "会议室 A" }];
const initialEvents: SchedulerEvent[] = [
  {
    id: "a",
    title: "产品评审",
    start: "2026-09-09T09:00:00",
    end: "2026-09-09T10:00:00",
    resourceIds: ["room"],
  },
  {
    id: "b",
    title: "技术评审",
    start: "2026-09-09T10:00:00",
    end: "2026-09-09T11:00:00",
    resourceIds: ["room"],
  },
];
export default function SchedulerAtomicSwap() {
  const scheduler = useRef<SchedulerInstance>(null);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const first = events.find((event) => event.id === "a");
  const second = events.find((event) => event.id === "b");
  async function swap() {
    if (!first || !second) return;
    await scheduler.current?.transaction([
      {
        type: "move",
        event: { ...first, start: second.start, end: second.end },
      },
      {
        type: "move",
        event: { ...second, start: first.start, end: first.end },
      },
    ]);
  }
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          会议室禁止重叠。两条日程可以通过一次事务交换时间；整体校验最终结果，任一项失败都不会改变另一项。
        </CAlert>
        <CButton onClick={swap} disabled={!first || !second}>
          交换两个会议的时间
        </CButton>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-09"
          defaultMode="resource-day"
          resources={resources}
          allowOverlap={false}
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
