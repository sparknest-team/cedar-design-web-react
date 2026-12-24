import { useMemo, useState } from "react";
import { Message, type SchedulerEvent } from "@cedar-design/ui-react";

interface TaggedEvent extends SchedulerEvent {
  category: "inspect" | "upgrade";
}

const engineers = [
  { label: "孟帅", value: "孟帅" },
  { label: "吴甲明", value: "吴甲明" },
  { label: "陈琳", value: "陈琳" },
];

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
    title: "【固件升级】嘉定超充集群 · 陈琳",
    start: "2026-12-21T14:00:00",
    end: "2026-12-21T16:00:00",
  },
  {
    id: "ev-3",
    category: "inspect",
    title: "【消防核验】苏州工业园站 · 吴甲明",
    start: "2026-12-22T10:00:00",
    end: "2026-12-22T12:00:00",
  },
];

export default function ProjectSchedule() {
  const [filterType, setFilterType] = useState<"all" | "inspect" | "upgrade">("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [allEvents, setAllEvents] = useState<TaggedEvent[]>(initialEvents);
  const [draft, setDraft] = useState({
    station: "杭州未来科技城站",
    category: "inspect" as "inspect" | "upgrade",
    owner: "吴甲明",
    slot: "09:00-11:00",
  });

  const visibleEvents = useMemo(
    () => (filterType === "all" ? allEvents : allEvents.filter((e) => e.category === filterType)),
    [allEvents, filterType],
  );

  function addSchedule() {
    if (!draft.station.trim()) {
      Message.warning("请输入目标场站");
      return false;
    }
    const [startHm, endHm] = draft.slot.split("-");
    const prefix = draft.category === "inspect" ? "【电气巡检】" : "【固件升级】";
    setAllEvents((prev) => [
      ...prev,
      {
        id: `ev-${prev.length + 1}`,
        category: draft.category,
        title: `${prefix}${draft.station} · ${draft.owner}`,
        start: `2026-12-21T${startHm}:00`,
        end: `2026-12-21T${endHm}:00`,
      },
    ]);
    Message.success("已排入巡检日历");
    return true;
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="巡检计划与排班日历"
        subtitle="基于 Scheduler 可视化编排现场巡检与维护窗口"
        showBack={false}
        extra={
          <CSpace wrap>
            <CRadioGroup
              aria-label="排期类型过滤"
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
          onValueChange={(next) =>
            setAllEvents((prev) =>
              filterType === "all"
                ? (next as TaggedEvent[])
                : [...prev.filter((e) => e.category !== filterType), ...(next as TaggedEvent[])],
            )
          }
        />
      </CCard>

      <CDialog
        open={dialogOpen}
        title="新增巡检排期"
        unmountOnClose
        onOpenChange={setDialogOpen}
        beforeClose={({ action }) => (action === "confirm" ? addSchedule() : true)}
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
            <CSelect
              aria-label="任务类型"
              value={draft.category}
              options={[
                { label: "现场电气巡检", value: "inspect" },
                { label: "夜间固件升级", value: "upgrade" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, category: (val as "inspect" | "upgrade") ?? "inspect" })}
            />
          </CFormItem>
          <CFormItem label="指派工程师">
            <CPeopleSelect
              aria-label="指派工程师"
              value={draft.owner}
              options={engineers}
              onValueChange={(val) => setDraft({ ...draft, owner: String(val ?? "吴甲明") })}
            />
          </CFormItem>
          <CFormItem label="执行时段 (2026-12-21)">
            <CSelect
              aria-label="执行时段"
              value={draft.slot}
              options={[
                { label: "上午 09:00 - 11:00", value: "09:00-11:00" },
                { label: "下午 13:30 - 15:30", value: "13:30-15:30" },
                { label: "晚间 19:00 - 21:00", value: "19:00-21:00" },
              ]}
              onValueChange={(val) => setDraft({ ...draft, slot: String(val ?? "09:00-11:00") })}
            />
          </CFormItem>
        </CForm>
      </CDialog>
    </CSpace>
  );
}
