import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { useState, useRef } from "react";
import type {
  SchedulerInstance,
  SchedulerRulePolicy,
  SchedulerEvent,
} from "@cedar-design/ui-react/scheduler";
const resources = [{ id: "device", label: "实验设备", capacity: 1 }];
const initialEvents: SchedulerEvent[] = [0, 1].map((i) => ({
  id: `load${i}`,
  title: `任务 ${i + 1}`,
  start: "2026-09-22T09:00:00",
  end: "2026-09-22T10:00:00",
  resourceIds: ["device"],
  resourceDetails: { device: { units: 0.5, role: i ? "协作" : "负责" } },
}));
export default function SchedulerAssignmentLoad() {
  const scheduler = useRef<SchedulerInstance>(null),
    sequence = useRef(2);
  const [events, setEvents] =
      useState<readonly SchedulerEvent[]>(initialEvents),
    [policy, setPolicy] = useState<SchedulerRulePolicy>({});
  function add() {
    const first = events[0];
    if (!first) return;
    const id = sequence.current++;
    void scheduler.current?.change({
      type: "create",
      event: { ...first, id: "load" + id, title: "任务" + " " + (id + 1) },
    });
  }
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CSpace direction="column" block>
        <CAlert>
          每条日程可配置资源占用量和角色。两条各占 0.5 的日程恰好占满容量
          1；尝试新增一条可验证阻止或提醒策略。详情中可直接修改分配信息，资源表头显示本日峰值负载。
        </CAlert>
        <CSpace wrap align="center">
          <CRadioGroup
            variant="enclosed"
            size="sm"
            aria-label="超载策略"
            value={policy.capacity === "warn" ? "warn" : "block"}
            options={[
              { label: "超载时阻止", value: "block" },
              { label: "超载时提醒", value: "warn" },
            ]}
            onValueChange={(next) =>
              setPolicy(next === "warn" ? { capacity: "warn" } : {})
            }
          />
          <CButton size="sm" onClick={add}>新增 0.5 占用</CButton>
        </CSpace>
        <CScheduler
          ref={scheduler}
          value={events}
          onValueChange={setEvents}
          defaultDate="2026-09-22"
          defaultMode="resource-timeline"
          defaultScale="hour"
          resources={resources}
          rulePolicy={policy}
          showAssignmentDetails
          showResourceLoad
          history
        />
      </CSpace>
    </CConfigProvider>
  );
}
