import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { useRef, useState } from "react";
import type {
  SchedulerEvent,
  SchedulerInstance,
} from "@cedar-design/ui-react/scheduler";
const resources = [{ id: "room", label: "协作会议室", capacity: 2 }];
const initialEvents: SchedulerEvent[] = [
  {
    id: "review",
    title: "设计方案评审",
    start: "2026-09-16T10:00:00",
    end: "2026-09-16T11:00:00",
    resourceIds: ["room"],
    description: "讨论方案与任务分配",
    metadata: { taskId: "design" },
  },
  {
    id: "all-day",
    title: "资料整理日",
    start: "2026-09-17",
    end: "2026-09-18",
    allDay: true,
  },
  {
    id: "backlog",
    title: "待安排的用户访谈",
    description: "确认参与人员后安排时间",
  },
];
export default function DuplicateEvents() {
  const scheduler = useRef<SchedulerInstance>(null);
  const [events, setEvents] =
    useState<readonly SchedulerEvent[]>(initialEvents);
  const [reject, setReject] = useState(false);
  async function persist() {
    if (reject) setReject(false);
    await new Promise((resolve) => setTimeout(resolve, 200));
    if (reject) throw new Error("Simulated save failure");
  }
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          点击日程详情中的“复制日程”，或使用下方按钮。副本取自已保存数据，生成新编号，尚未保存的表单修改不会带入。保存前可调整时间和人员；取消不创建日程。会议室容量为
          2，可体验第三条同时预约被拦截。
        </CAlert>
        <CSpace wrap>
          <CButton onClick={() => scheduler.current?.duplicateEvent("review")}>
            复制评审会议
          </CButton>
          <CButton onClick={() => scheduler.current?.duplicateEvent("all-day")}>
            复制全天任务
          </CButton>
          <CButton onClick={() => scheduler.current?.duplicateEvent("backlog")}>
            复制未排期任务
          </CButton>
          <CCheckbox
            checked={reject}
            onValueChange={(v) => setReject(v === true)}
          >
            下一次副本保存失败
          </CCheckbox>
          <CTag>已保存 {events.length} 条日程</CTag>
        </CSpace>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          resources={resources}
          defaultDate="2026-09-16"
          defaultMode="week"
          history
          beforeTransaction={persist}
        />
      </CSpace>
    </CConfigProvider>
  );
}
