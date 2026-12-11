import { useRef, useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type {
  SchedulerInstance,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import {
  getSchedulerRange,
  getSchedulerResourceLoad,
  schedulerDateKey,
} from "@cedar-design/ui-react/scheduler/core";
const initialEvents: SchedulerEvent[] = [
  {
    id: "sample-a",
    title: "样品甲",
    start: "2026-09-15T09:00:00",
    end: "2026-09-15T11:00:00",
    resourceIds: ["lab"],
  },
  {
    id: "sample-b",
    title: "样品乙",
    start: "2026-09-15T10:00:00",
    end: "2026-09-15T12:00:00",
    resourceIds: ["lab"],
  },
];
function format(date: Date) {
  return (
    schedulerDateKey(date) +
    " " +
    String(date.getHours()).padStart(2, "0") +
    ":" +
    String(date.getMinutes()).padStart(2, "0")
  );
}
export default function SchedulerResourceCapacity() {
  const scheduler = useRef<SchedulerInstance>(null);
  const [capacity, setCapacity] = useState(2);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [result, setResult] = useState("");
  const [range, setRange] = useState(() =>
    getSchedulerRange("2026-09-15", "day"),
  );
  const equipment = { id: "lab", label: "检测设备", capacity };
  const load = getSchedulerResourceLoad(events, equipment, range);
  async function addThird() {
    if (events.some((event) => event.id === "sample-c")) {
      setResult("第三单已存在，可撤销或重置后重试");
      return;
    }
    const saved = await scheduler.current?.change({
      type: "create",
      event: {
        id: "sample-c",
        title: "样品丙",
        start: "2026-09-15T10:30:00",
        end: "2026-09-15T11:00:00",
        resourceIds: ["lab"],
      },
    });
    setResult(saved ? "第三单已保存" : "第三单未保存：超出容量");
  }
  function reset() {
    setEvents(initialEvents);
    setCapacity(2);
    setResult("");
    scheduler.current?.goToDate(new Date(2026, 8, 15));
  }
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          检测设备默认可并行处理 2 个任务。09:00–11:00 与 10:00–12:00
          的两单已占满
          10:00–11:00；尝试追加第三单，或提高容量后重试。降低容量保留已有日程，并在下方标出超额时段。
        </CAlert>
        <CSpace wrap>
          {[1, 2, 3].map((n) => (
            <CButton key={n} onClick={() => setCapacity(n)}>
              容量设为 {n}
            </CButton>
          ))}
          <CButton status="primary" onClick={addThird}>
            尝试追加第三单
          </CButton>
          <CButton onClick={reset}>重置容量示例</CButton>
          <CTag>当前容量：{capacity}</CTag>
          {result && <CTag>{result}</CTag>}
        </CSpace>
        <CSpace direction="column" block>
          {load.map((span) => (
            <CTag
              key={+span.start}
              status={span.exceeded ? "danger" : "success"}
            >
              {format(span.start)}–{format(span.end)}：{span.load}/
              {span.capacity} {span.exceeded ? "超出容量" : "容量内"}
            </CTag>
          ))}
          {!load.length && <CTag>当前可见范围没有占用</CTag>}
        </CSpace>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-15"
          defaultMode="resource-timeline"
          defaultScale="hour"
          resources={[equipment]}
          history
          onRangeChange={setRange}
          renderResourceHeader={({ resource }) => (
            <CSpace>
              <span>{resource?.label}</span>
              <CTag>容量 {resource?.capacity}</CTag>
            </CSpace>
          )}
        />
      </CSpace>
    </CConfigProvider>
  );
}
