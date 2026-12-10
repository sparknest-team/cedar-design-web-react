import { useRef, useState } from "react";
import type {
  SchedulerBeforeTransaction,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
const resources = [
  { id: "design", label: "林夏 · 设计" },
  { id: "frontend", label: "陈舟 · 前端" },
  { id: "backend", label: "许然 · 后端" },
];
const initialEvents: SchedulerEvent[] = [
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
export default function BatchSchedule() {
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [selected, setSelected] = useState<string[]>([]);
  const [reject, setReject] = useState(false);
  const rejectSave = useRef(false);
  const [status, setStatus] = useState("尚未提交");
  const persist: SchedulerBeforeTransaction = async (context) => {
    setStatus(`正在提交 ${context.changes.length} 项变更…`);
    await new Promise((resolve) => setTimeout(resolve, 350));
    if (rejectSave.current) {
      setStatus("整批保存失败，日程和历史均保留");
      throw new Error("Demo rejected");
    }
    setStatus(
      `已提交 ${context.changes.length} 项变更（${context.action === "undo" ? "撤销" : context.action === "redo" ? "重做" : "修改"}）`,
    );
  };
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          开启“多选”后点击日程卡片，可整批后移一天、添加资源或删除。共享日程在多个资源列中只计为一项；撤销和重做同样经过保存接口。
        </CAlert>
        <CCheckbox
          checked={reject}
          onValueChange={(v) => {
            rejectSave.current = v === true;
            setReject(v === true);
          }}
        >
          模拟整批保存失败
        </CCheckbox>
        <CScheduler
          value={events}
          onValueChange={setEvents}
          selectedKeys={selected}
          onSelectedKeysChange={setSelected}
          defaultDate="2026-09-09"
          defaultMode="resource-timeline"
          resources={resources}
          selectable
          history
          beforeTransaction={persist}
        />
        <CTag>{status}</CTag>
      </CSpace>
    </CConfigProvider>
  );
}
