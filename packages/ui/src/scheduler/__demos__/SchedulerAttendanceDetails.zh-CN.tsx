import { useLayoutEffect, useRef, useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { PopoverPlacement } from "@cedar-design/ui-react/popover";
import type { SchedulerEvent, SchedulerResource } from "@cedar-design/ui-react/scheduler/core";
type TaskCalendarTask = {
  id: string;
  title: string;
  deviceId: string;
  skill: string;
  standardMinutes: number;
};

type TaskCalendarPunchRecord = {
  id: string;
  deviceId: string;
  checkedInAt: string;
  checkedOutAt?: string;
};

type TaskCalendarOrder = {
  id: string;
  kind: "work" | "rest";
  status: "planned" | "active" | "review" | "closed";
  source?: string;
  personId: string;
  plannedStart: string;
  plannedEnd: string;
  actualStart?: string;
  actualEnd?: string;
  tasks: TaskCalendarTask[];
  punchRecords: TaskCalendarPunchRecord[];
  color: string;
};

/** Demo-only adapter: the Scheduler receives display fields and stable business IDs. */
function toTaskCalendarEvent(order: TaskCalendarOrder): SchedulerEvent {
  const closed = order.status === "closed";
  const rest = order.kind === "rest";
  const deviceIds = [...new Set(order.tasks.map((task) => task.deviceId))];
  return {
    id: order.id,
    title: rest
      ? "休息"
      : order.tasks.map((task) => task.title).join("、") || "无主题",
    start: closed && order.actualStart ? order.actualStart : order.plannedStart,
    end: closed && order.actualEnd ? order.actualEnd : order.plannedEnd,
    resourceIds: [order.personId, ...deviceIds],
    readonly: closed || rest,
    color: order.color,
    backgroundColor: rest ? "#f0fff4" : "#e6f4ff",
    backgroundPattern: rest ? "diagonal-stripes" : "solid",
    metadata: {
      attendanceOrderId: order.id,
      taskIds: order.tasks.map((task) => task.id),
      typeId: order.kind,
      status: order.status,
    },
  };
}

const resources: SchedulerResource[] = [
  { id: "person-li", label: "李卫东" },
  { id: "person-zhang", label: "张志强" },
  { id: "device-a", label: "月检站 A" },
  { id: "device-c", label: "预警处理台 C" },
];
const initialOrders: TaskCalendarOrder[] = [
  {
    id: "detail-101",
    kind: "work",
    status: "review",
    source: "设备待办",
    personId: "person-li",
    plannedStart: "2026-09-09T09:00:00",
    plannedEnd: "2026-09-09T11:00:00",
    tasks: [
      {
        id: "WO-301",
        title: "月检与运行参数复核",
        deviceId: "device-a",
        skill: "inspection",
        standardMinutes: 120,
      },
    ],
    punchRecords: [
      {
        id: "punch-1",
        deviceId: "device-a",
        checkedInAt: "2026-09-09T09:12:00",
        checkedOutAt: "2026-09-09T10:48:00",
      },
    ],
    color: "#1677ff",
  },
  {
    id: "detail-102",
    kind: "work",
    status: "closed",
    source: "站长负责范围",
    personId: "person-zhang",
    plannedStart: "2026-09-09T13:00:00",
    plannedEnd: "2026-09-09T14:00:00",
    actualStart: "2026-09-09T13:08:00",
    actualEnd: "2026-09-09T13:52:00",
    tasks: [
      {
        id: "WO-302",
        title: "预警处理",
        deviceId: "device-c",
        skill: "warning",
        standardMinutes: 60,
      },
    ],
    punchRecords: [
      {
        id: "punch-2",
        deviceId: "device-c",
        checkedInAt: "2026-09-09T13:08:00",
        checkedOutAt: "2026-09-09T13:52:00",
      },
    ],
    color: "#86909c",
  },
  {
    id: "detail-rest",
    kind: "rest",
    status: "planned",
    source: "个人安排",
    personId: "person-li",
    plannedStart: "2026-09-09T12:00:00",
    plannedEnd: "2026-09-09T13:00:00",
    tasks: [],
    punchRecords: [],
    color: "#00a854",
  },
];
function totalMinutes(order: TaskCalendarOrder) {
  return order.tasks.reduce((total, task) => total + task.standardMinutes, 0);
}
function deviceLabels(order: TaskCalendarOrder) {
  return (
    [...new Set(order.tasks.map((task) => resourceLabel(task.deviceId)))].join(
      "、",
    ) || "无"
  );
}

function resourceLabel(id?: string) {
  return resources.find((resource) => resource.id === id)?.label ?? "未知";
}
function skillLabel(skill: string) {
  const labels: Record<string, string> = { inspection: "巡检", warning: "预警处理" };
  return labels[skill] ?? skill;
}
function statusLabel(order: TaskCalendarOrder) {
  if (order.kind === "rest") return "休息";
  return {
    planned: "计划中",
    active: "执行中",
    review: "待关单",
    closed: "已完成",
  }[order.status];
}
function latestPunch(order: TaskCalendarOrder) {
  const record = order.punchRecords.at(-1);
  return record
    ? `${displayTime(record.checkedInAt)} – ${displayTime(record.checkedOutAt)}`
    : "暂无";
}
function timeRange(event: SchedulerEvent) {
  return `${displayTime(event.start)} – ${displayTime(event.end)}`;
}
function displayTime(value?: string | number | Date) {
  return value == null
    ? "未记录"
    : new Date(value).toLocaleString('zh-CN', {
        month: "numeric",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
}

export default function AttendanceDetails() {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedId, setSelectedId] = useState<string>();
  const [details, setDetails] = useState(false);
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const clicked = useRef<HTMLElement | null>(null);
  const current = orders.find(order => order.id === selectedId);
  const events = orders.map(toTaskCalendarEvent);
  const [content, setContent] = useState<HTMLDivElement | null>(null);
  const [placement, setPlacement] = useState<PopoverPlacement>("right-start");
  useLayoutEffect(() => {
    const view = anchor?.ownerDocument.defaultView;
    const panel = content?.closest<HTMLElement>(".c-trigger__popup");
    if (!anchor || !panel || !view) return;
    function measure() {
      if (!anchor || !panel || !view) return;
      const card = anchor.getBoundingClientRect();
      const viewport = view.visualViewport;
      const top = (viewport?.offsetTop ?? 0) + 8;
      const left = (viewport?.offsetLeft ?? 0) + 8;
      const right = left + (viewport?.width ?? view.innerWidth) - 16;
      const bottom = top + (viewport?.height ?? view.innerHeight) - 16;
      const height = panel.offsetHeight;
      const side =
        card.right + 10 + panel.offsetWidth <= right
          ? "right"
          : card.left - 10 - panel.offsetWidth >= left
            ? "left"
            : undefined;
      if (side) {
        const overflow = (y: number) =>
          Math.max(0, top - y) + Math.max(0, y + height - bottom);
        setPlacement(
          overflow(card.top) <= overflow(card.bottom - height)
            ? `${side}-start`
            : `${side}-end`,
        );
      } else {
        setPlacement(
          bottom - card.bottom >= height + 10 ||
            bottom - card.bottom >= card.top - top
            ? "bottom-start"
            : "top-start",
        );
      }
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(anchor);
    observer.observe(panel);
    view.addEventListener("scroll", measure, true);
    view.addEventListener("resize", measure);
    view.visualViewport?.addEventListener("resize", measure);
    view.visualViewport?.addEventListener("scroll", measure);
    return () => {
      observer.disconnect();
      view.removeEventListener("scroll", measure, true);
      view.removeEventListener("resize", measure);
      view.visualViewport?.removeEventListener("resize", measure);
      view.visualViewport?.removeEventListener("scroll", measure);
    };
  }, [anchor, content]);

  function closeOrder(order: TaskCalendarOrder) {
    const first = order.punchRecords[0]?.checkedInAt;
    const last = order.punchRecords.at(-1)?.checkedOutAt;
    if (!first || !last) return;
    setOrders(previous => previous.map(item => item.id === order.id
      ? { ...item, status: "closed", actualStart: first, actualEnd: last }
      : item));
  }

  return <CConfigProvider locale={cedarZhCN}>
    <CAlert>点击日程先查看业务摘要，再进入高级详情。完整出勤单、任务与打卡记录由页面按 metadata ID 查询，Scheduler 只保存展示字段和业务 ID。</CAlert>
    <div onClickCapture={e => { clicked.current = (e.target as Element).closest<HTMLElement>(".c-scheduler__event"); }}>
      <CScheduler value={events} editable={false} resources={resources} defaultDate="2026-09-09" defaultMode="resource-day"
        startHour={0} endHour={24} initialScrollMinute={420} modes={["resource-day"]} showSidebar={false}
        renderEvent={event => {
          const order = orders.find(item => item.id === event.metadata?.attendanceOrderId);
          return <span style={{ opacity: event.readonly ? 0.55 : undefined }}>{event.title} · {resourceLabel(order?.personId)}</span>;
        }}
        onEditorRequest={request => {
          if (request.action !== "edit") return;
          setSelectedId(String(request.event.metadata?.attendanceOrderId ?? request.event.id));
          setAnchor(clicked.current);
        }} />
    </div>
    {anchor && current && <CPopover open reference={anchor} title={toTaskCalendarEvent(current).title}
      trigger={[]} placement={placement} autoFitPosition={false} showArrow={false} popupOffset={10}
      popupStyle={{ width: 360, maxWidth: "calc(100vw - 16px)", maxHeight: "calc(100vh - 16px)", overflow: "auto", overflowWrap: "anywhere", boxSizing: "border-box" }}
      onOpenChange={open => { if (!open) setAnchor(null); }} onClickOutside={() => setAnchor(null)}
      content={<div ref={setContent}><CSpace direction="column" block>
        <CSpace><CTag>{statusLabel(current)}</CTag><CTag>{current.source}</CTag></CSpace>
        <strong>{timeRange(toTaskCalendarEvent(current))}</strong>
        <span>{current.tasks.length} 项任务 · {totalMinutes(current)} 分钟 · 1 人</span>
        <span>设备：{deviceLabels(current)}</span><span>最近打卡：{latestPunch(current)}</span>
        <CSpace><CButton status="primary" onClick={() => { setAnchor(null); setDetails(true); }}>高级详情</CButton>
          <CButton onClick={() => setAnchor(null)}>关闭</CButton></CSpace>
      </CSpace></div>} />}
    <CDialog open={details} onOpenChange={setDetails} title="出勤单高级详情" footer={false}>
      {current && <CSpace direction="column" block>
        <CSpace><CTag>{statusLabel(current)}</CTag><CTag>{current.source}</CTag></CSpace>
        <p style={{ lineHeight: 1.6 }}>执行人：{resourceLabel(current.personId)} · 人数：1</p>
        <p style={{ lineHeight: 1.6 }}>计划时间：{displayTime(current.plannedStart)} – {displayTime(current.plannedEnd)}</p>
        {current.actualStart && <p style={{ lineHeight: 1.6 }}>实际时间：{displayTime(current.actualStart)} – {displayTime(current.actualEnd)}</p>}
        <CDivider /><strong>任务与工单</strong>
        {current.tasks.map(task => <div key={task.id}><CLink href={`#work-order-${task.id}`}>{task.title}</CLink> · 技能 {skillLabel(task.skill)} · {task.standardMinutes} 分钟</div>)}
        <p style={{ lineHeight: 1.6 }}>总标准工时：{totalMinutes(current)} 分钟</p>
        <CDivider /><strong>打卡记录</strong>
        {current.punchRecords.map(record => <div key={record.id}>{resourceLabel(record.deviceId)}： {displayTime(record.checkedInAt)} – {displayTime(record.checkedOutAt)}</div>)}
        {!current.punchRecords.length && <CEmpty description="暂无打卡记录" />}
        <CSpace><CButton onClick={() => setDetails(false)}>关闭</CButton>
          {current.status !== "closed" && current.kind !== "rest" && <CButton status="primary" onClick={() => closeOrder(current)}>按实际打卡时间关单</CButton>}
        </CSpace>
      </CSpace>}
    </CDialog>
  </CConfigProvider>;
}
