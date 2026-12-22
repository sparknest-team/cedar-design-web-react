import { useLayoutEffect, useRef, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { PopoverPlacement } from "@cedar-design/ui-react/popover";
import type { SchedulerEvent, SchedulerResource } from "@cedar-design/ui-react/scheduler/core";
type TaskCalendarTask = {
  id: string
  title: string
  deviceId: string
  skill: string
  standardMinutes: number
}

type TaskCalendarPunchRecord = {
  id: string
  deviceId: string
  checkedInAt: string
  checkedOutAt?: string
}

type TaskCalendarOrder = {
  id: string
  kind: 'work' | 'rest'
  status: 'planned' | 'active' | 'review' | 'closed'
  source?: string
  personId: string
  plannedStart: string
  plannedEnd: string
  actualStart?: string
  actualEnd?: string
  tasks: TaskCalendarTask[]
  punchRecords: TaskCalendarPunchRecord[]
  color: string
}

function toTaskCalendarEvent(order: TaskCalendarOrder): SchedulerEvent {
  const closed = order.status === 'closed'
  const rest = order.kind === 'rest'
  const deviceIds = [...new Set(order.tasks.map((task) => task.deviceId))]
  return {
    id: order.id,
    title: rest ? 'Rest' : order.tasks.map((task) => task.title).join(', ') || 'No theme',
    start: closed && order.actualStart ? order.actualStart : order.plannedStart,
    end: closed && order.actualEnd ? order.actualEnd : order.plannedEnd,
    resourceIds: [order.personId, ...deviceIds],
    readonly: closed || rest,
    color: order.color,
    backgroundColor: rest ? '#f0fff4' : '#e6f4ff',
    backgroundPattern: rest ? 'diagonal-stripes' : 'solid',
    metadata: {
      attendanceOrderId: order.id,
      taskIds: order.tasks.map((task) => task.id),
      typeId: order.kind,
      status: order.status,
    },
  }
}

const resources: SchedulerResource[] = [
  { id: 'person-li', label: 'Weidong Li' },
  { id: 'person-zhang', label: 'Zhiqiang Zhang' },
  { id: 'device-a', label: 'Monthly inspection station A' },
  { id: 'device-c', label: 'Alert dashboard C' },
]
const initialOrders: TaskCalendarOrder[] = [
  {
    id: 'detail-101',
    kind: 'work',
    status: 'review',
    source: 'Device backlog',
    personId: 'person-li',
    plannedStart: '2026-09-09T09:00:00',
    plannedEnd: '2026-09-09T11:00:00',
    tasks: [
      {
        id: 'WO-301',
        title: 'Monthly inspection and parameter review',
        deviceId: 'device-a',
        skill: 'inspection',
        standardMinutes: 120,
      },
    ],
    punchRecords: [
      {
        id: 'punch-1',
        deviceId: 'device-a',
        checkedInAt: '2026-09-09T09:12:00',
        checkedOutAt: '2026-09-09T10:48:00',
      },
    ],
    color: '#1677ff',
  },
  {
    id: 'detail-102',
    kind: 'work',
    status: 'closed',
    source: 'Station manager coverage',
    personId: 'person-zhang',
    plannedStart: '2026-09-09T13:00:00',
    plannedEnd: '2026-09-09T14:00:00',
    actualStart: '2026-09-09T13:08:00',
    actualEnd: '2026-09-09T13:52:00',
    tasks: [
      {
        id: 'WO-302',
        title: 'Alert handling',
        deviceId: 'device-c',
        skill: 'warning',
        standardMinutes: 60,
      },
    ],
    punchRecords: [
      {
        id: 'punch-2',
        deviceId: 'device-c',
        checkedInAt: '2026-09-09T13:08:00',
        checkedOutAt: '2026-09-09T13:52:00',
      },
    ],
    color: '#86909c',
  },
  {
    id: 'detail-rest',
    kind: 'rest',
    status: 'planned',
    source: 'Personal schedule',
    personId: 'person-li',
    plannedStart: '2026-09-09T12:00:00',
    plannedEnd: '2026-09-09T13:00:00',
    tasks: [],
    punchRecords: [],
    color: '#00a854',
  },
];
function totalMinutes(order: TaskCalendarOrder) {
  return order.tasks.reduce((total, task) => total + task.standardMinutes, 0)
}
function deviceLabels(order: TaskCalendarOrder) {
  return [...new Set(order.tasks.map((task) => resourceLabel(task.deviceId)))].join(', ') || 'None'
}

function resourceLabel(id?: string) {
  return resources.find((resource) => resource.id === id)?.label ?? 'Unknown'
}
function skillLabel(skill: string) {
  const labels: Record<string, string> = { inspection: 'Inspection', warning: 'Alert handling' };
  return labels[skill] ?? skill;
}
function statusLabel(order: TaskCalendarOrder) {
  if (order.kind === 'rest') return 'Rest'
  return {
    planned: 'Planned',
    active: 'Running',
    review: 'Awaiting closure',
    closed: 'Completed',
  }[order.status]
}
function latestPunch(order: TaskCalendarOrder) {
  const record = order.punchRecords.at(-1)
  return record ? `${displayTime(record.checkedInAt)} – ${displayTime(record.checkedOutAt)}` : 'None'
}
function timeRange(event: SchedulerEvent) {
  return `${displayTime(event.start)} – ${displayTime(event.end)}`
}
function displayTime(value?: string | number | Date) {
  return value == null
    ? 'Not recorded'
    : new Date(value).toLocaleString('en-US', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      })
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

  return <CConfigProvider locale={cedarEnUS}>
    <CAlert>Click an event for its summary, then open advanced details. The page loads attendance, tasks and check-ins by metadata ID Search, Scheduler Save only the display field and business ID.</CAlert>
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
        <span>{current.tasks.length} tasks · {totalMinutes(current)} minutes · 1 people</span>
        <span>Device: {deviceLabels(current)}</span><span>Last check-in: {latestPunch(current)}</span>
        <CSpace><CButton status="primary" onClick={() => { setAnchor(null); setDetails(true); }}>Advanced details</CButton>
          <CButton onClick={() => setAnchor(null)}>Close</CButton></CSpace>
      </CSpace></div>} />}
    <CDialog open={details} onOpenChange={setDetails} title="Advanced attendance details" footer={false}>
      {current && <CSpace direction="column" block>
        <CSpace><CTag>{statusLabel(current)}</CTag><CTag>{current.source}</CTag></CSpace>
        <p style={{ lineHeight: 1.6 }}>Assignee: {resourceLabel(current.personId)} · Headcount: 1</p>
        <p style={{ lineHeight: 1.6 }}>Scheduled time: {displayTime(current.plannedStart)} – {displayTime(current.plannedEnd)}</p>
        {current.actualStart && <p style={{ lineHeight: 1.6 }}>Actual time: {displayTime(current.actualStart)} – {displayTime(current.actualEnd)}</p>}
        <CDivider /><strong>Tasks and tickets</strong>
        {current.tasks.map(task => <div key={task.id}><CLink href={`#work-order-${task.id}`}>{task.title}</CLink> · Skills {skillLabel(task.skill)} · {task.standardMinutes} minutes</div>)}
        <p style={{ lineHeight: 1.6 }}>Total standard hours: {totalMinutes(current)} minutes</p>
        <CDivider /><strong>Check-in log</strong>
        {current.punchRecords.map(record => <div key={record.id}>{resourceLabel(record.deviceId)}: {displayTime(record.checkedInAt)} – {displayTime(record.checkedOutAt)}</div>)}
        {!current.punchRecords.length && <CEmpty description="No check-ins" />}
        <CSpace><CButton onClick={() => setDetails(false)}>Close</CButton>
          {current.status !== "closed" && current.kind !== "rest" && <CButton status="primary" onClick={() => closeOrder(current)}>Close with actual check-in time</CButton>}
        </CSpace>
      </CSpace>}
    </CDialog>
  </CConfigProvider>;
}
