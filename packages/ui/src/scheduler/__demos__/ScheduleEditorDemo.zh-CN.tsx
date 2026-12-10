import { useState, useEffect, useRef } from "react";
import type {
  SchedulerBeforeChange,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const resources = [
  { id: "design", label: "林夏 · 设计" },
  { id: "frontend", label: "陈舟 · 前端" },
  { id: "backend", label: "许然 · 后端" },
];
function createEvents(): SchedulerEvent[] {
  return [
    {
      id: "review",
      title: "首页设计评审",
      start: "2026-09-09T09:00:00",
      end: "2026-09-09T10:30:00",
      resourceIds: ["design", "frontend"],
      description: "共同参加的日程，移动时所有参与人的时间一起改变。",
    },
    {
      id: "api",
      title: "接口联调",
      start: "2026-09-09T10:00:00",
      end: "2026-09-09T12:00:00",
      resourceIds: ["frontend", "backend"],
    },
    {
      id: "research",
      title: "用户访谈",
      start: "2026-09-10T14:00:00",
      end: "2026-09-10T16:00:00",
      resourceIds: ["design"],
    },
    {
      id: "release",
      title: "发布窗口",
      start: "2026-09-11",
      end: "2026-09-12",
      allDay: true,
      resourceIds: ["frontend", "backend"],
    },
    { id: "todo", title: "完善空状态交互", resourceIds: ["design"] },
  ];
}
export default function AsyncChange() {
  const [events, setEvents] = useState<readonly SchedulerEvent[]>(createEvents);
  const [reject, setReject] = useState(false);
  const [accept, setAccept] = useState(true);
  const acceptsUpdates = useRef(true);
  const [outcome, setOutcome] = useState("尚未操作");
  const [count, setCount] = useState(0);
  const pending = useRef(new Map<ReturnType<typeof setTimeout>, () => void>());
  function cancelPending() {
    for (const [timer, cancel] of pending.current) {
      clearTimeout(timer);
      cancel();
    }
    pending.current.clear();
  }
  useEffect(() => cancelPending, []);
  const beforeChange: SchedulerBeforeChange = () =>
    new Promise<boolean>((resolve, rejectRequest) => {
      const timer = setTimeout(() => {
        pending.current.delete(timer);
        setCount(pending.current.size);
        if (reject) {
          setReject(false);
          rejectRequest(new Error("模拟接口失败"));
        } else resolve(true);
      }, 600);
      pending.current.set(timer, () => resolve(false));
      setCount(pending.current.size);
    });
  function reset() {
    cancelPending();
    setCount(0);
    setEvents(createEvents());
    setOutcome("已重置");
  }
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section className="scheduler-async-demo">
        <CSpace direction="column" block>
          <CSpace>
            <CCheckbox
              checked={reject}
              onValueChange={(v) => setReject(v === true)}
            >
              下一次模拟保存失败
            </CCheckbox>
            <CCheckbox
              checked={accept}
              onValueChange={(v) => {
                acceptsUpdates.current = v === true;
                setAccept(v === true);
              }}
            >
              父组件接受更新
            </CCheckbox>
            <CButton onClick={reset}>重置日程</CButton>
          </CSpace>
          <p>
            本地模拟 600ms
            保存；失败开关在一次失败后自动复位，可直接重试。取消或父组件拒绝提案不改变已保存值。
          </p>
          <CScheduler
            value={events}
            onValueChange={(next) => {
              if (acceptsUpdates.current) setEvents(next);
            }}
            defaultDate="2026-09-09"
            defaultMode="resource-day"
            resources={resources}
            beforeChange={beforeChange}
            onChange={() =>
              setOutcome(
                acceptsUpdates.current ? "父组件已接受" : "父组件未接受提案",
              )
            }
            onChangeError={() => setOutcome("保存失败，原值不变")}
          />
          <p role="status">
            {outcome}；活动请求：{count}
          </p>
          <ul aria-label="异步已提交日程">
            {events.map((event) => (
              <li key={event.id} data-demo-event={event.id}>
                {event.title}：{String(event.start ?? "未排期")} →{" "}
                {String(event.end ?? "未排期")}；资源：
                {event.resourceIds?.join(",")}
              </li>
            ))}
          </ul>
        </CSpace>
      </section>
    </CConfigProvider>
  );
}
