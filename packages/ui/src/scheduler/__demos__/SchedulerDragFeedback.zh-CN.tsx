import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { useState, type CSSProperties } from "react";
import type {
  SchedulerEvent,
  SchedulerResource,
} from "@cedar-design/ui-react/scheduler";
const resources: SchedulerResource[] = [
  { id: "a", label: "工作台 A" },
  { id: "b", label: "工作台 B" },
];
function createEvents(): SchedulerEvent[] {
  return [
    {
      id: "design",
      title: "方案制作",
      description: "自定义卡片内容也会出现在虚影中",
      start: "2026-09-09T09:00:00",
      end: "2026-09-09T10:30:00",
      resourceIds: ["a"],
    },
    {
      id: "review",
      title: "验收检查",
      description: "试着拖动上边缘或下边缘",
      start: "2026-09-09T11:00:00",
      end: "2026-09-09T12:00:00",
      resourceIds: ["b"],
    },
  ];
}
export default function DragFeedback() {
  const [events, setEvents] = useState<readonly SchedulerEvent[]>(createEvents);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section className="scheduler-drag-demo">
        <p>
          拖动日程主体查看虚影和目标预览；拖上边缘调整开始，拖下边缘调整结束。按
          Escape 取消，松手才提交。
        </p>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-09"
          defaultMode="resource-day"
          resources={resources}
          resourceLabel="工作台"
          startHour={8}
          endHour={16}
          step={15}
          showSidebar={false}
          style={{ "--c-scheduler-max-height": "560px" } as CSSProperties}
          renderEvent={(event) => (
            <>
              <strong>{event.title}</strong>
              <br />
              <span>{event.description}</span>
            </>
          )}
        />
        <CButton onClick={() => setEvents(createEvents())}>重置日程</CButton>
        <ul aria-label="已提交日程">
          {events.map((event) => (
            <li key={event.id} data-demo-event={event.id}>
              {event.title}：{String(event.start)} → {String(event.end)}；资源：
              {event.resourceIds?.join(", ") || "无"}
            </li>
          ))}
        </ul>
      </section>
    </CConfigProvider>
  );
}
