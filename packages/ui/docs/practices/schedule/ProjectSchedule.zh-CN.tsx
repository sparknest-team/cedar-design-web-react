import { useMemo, useState } from "react";
import { Message, type SchedulerEvent } from "@cedar-design/ui-react";

interface TaggedEvent extends SchedulerEvent {
  category: "inspect" | "upgrade";
}

const initialEvents: TaggedEvent[] = [
  {
    id: "ev-1",
    category: "inspect",
    title: "【电气巡检】虹桥换电站 · 孟帅",
    start: "2026-12-21T09:30:00",
    end: "2026-12-21T11:30:00",
  },
  {
    id: "ev-2",
    category: "upgrade",
    title: "【固件升级】嘉定超充集群 · 林悦",
    start: "2026-12-21T14:00:00",
    end: "2026-12-21T16:00:00",
  },
  {
    id: "ev-3",
    category: "inspect",
    title: "【消防核验】苏州工业园站 · 周凯",
    start: "2026-12-22T10:00:00",
    end: "2026-12-22T12:00:00",
  },
];

export default function ProjectSchedule() {
  const [events, setEvents] = useState<TaggedEvent[]>(initialEvents);
  const [filterType, setFilterType] = useState<"all" | "inspect" | "upgrade">("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [draft, setDraft] = useState({
    station: "杭州未来科技城站",
    category: "inspect" as "inspect" | "upgrade",
    owner: "孟帅",
    slot: "09:00-11:00",
  });

  const visibleEvents = useMemo(
    () => (filterType === "all" ? events : events.filter((e) => e.category === filterType)),
    [events, filterType],
  );

  function addSchedule() {
    if (!draft.station.trim()) return;
    const [startHm, endHm] = draft.slot.split("-");
    const prefix = draft.category === "inspect" ? "【电气巡检】" : "【固件升级】";
    setEvents((prev) => [
      ...prev,
      {
        id: `ev-${prev.length + 1}`,
        category: draft.category,
        title: `${prefix}${draft.station} · ${draft.owner}`,
        start: `2026-12-21T${startHm}:00`,
        end: `2026-12-21T${endHm}:00`,
      },
    ]);
    setDialogOpen(false);
    Message.success("新巡检班次已排入日历");
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="巡检计划与排班日历"
        subtitle="基于 Scheduler 可视化统筹现场巡检班次与固件维护窗口"
        extra={
          <CSpace wrap>
            <CRadioGroup
              aria-label="排期类型筛选"
              variant="enclosed"
              value={filterType}
              options={[
                { label: "全部排期", value: "all" },
                { label: "现场巡检", value: "inspect" },
                { label: "固件升级", value: "upgrade" },
              ]}
              onValueChange={(val) => setFilterType(val as typeof filterType)}
            />
            <CButton status="primary" variant="default" onClick={() => setDialogOpen(true)}>
              新增排期
            </CButton>
          </CSpace>
        }
      />

      <CCard>
        <CScheduler
          value={visibleEvents}
          defaultDate="2026-12-21"
          onValueChange={(next) => setEvents(next as TaggedEvent[])}
        />
      </CCard>

      <CDialog
        open={dialogOpen}
        title="新增巡检排期"
        onOpenChange={setDialogOpen}
        onConfirm={addSchedule}
      >
        <CForm layout="vertical">
          <CFormItem label="目标场站" required>
            <CInput
              aria-label="目标场站"
              value={draft.station}
              onValueChange={(val) => setDraft({ ...draft, station: val ?? "" })}
            />
          </CFormItem>
          <CFormItem label="任务类型">
            <CRadioGroup
              aria-label="任务类型"
              variant="enclosed"
              value={draft.category}
              options={[
                { label: "现场电气巡检", value: "inspect" },
                { label: "夜间固件升级", value: "upgrade" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, category: val as "inspect" | "upgrade" })}
            />
          </CFormItem>
          <CFormItem label="指派工程师">
            <CRadioGroup
              aria-label="指派工程师"
              variant="enclosed"
              value={draft.owner}
              options={["孟帅", "林悦", "周凯"]}
              onValueChange={(val) => setDraft({ ...draft, owner: String(val) })}
            />
          </CFormItem>
          <CFormItem label="执行时段 (2026-12-21)">
            <CRadioGroup
              aria-label="执行时段"
              variant="enclosed"
              value={draft.slot}
              options={[
                { label: "09:00 - 11:00", value: "09:00-11:00" },
                { label: "13:30 - 15:30", value: "13:30-15:30" },
                { label: "16:30 - 18:30", value: "16:30-18:30" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, slot: String(val) })}
            />
          </CFormItem>
        </CForm>
      </CDialog>
    </CSpace>
  );
}
