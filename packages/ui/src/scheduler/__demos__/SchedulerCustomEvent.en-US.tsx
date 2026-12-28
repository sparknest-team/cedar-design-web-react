import { useEffect, useRef, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { cloneSchedulerEvent, schedulerDate, type SchedulerResource, type SchedulerEvent, type SchedulerEventBackgroundPattern } from "@cedar-design/ui-react/scheduler/core";
import type { SchedulerBeforeChange, SchedulerEditorControls } from "@cedar-design/ui-react/scheduler";

const resources: SchedulerResource[] = [
  { id: 'design', label: 'Xia Lin · Design' },
  { id: 'frontend', label: 'Zhou Chen · Frontend' },
  { id: 'backend', label: 'Ran Xu · Backend' },
];
type EventType = {
  id: string
  label: string
  description: string
  title: string
  color: string
  backgroundColor: string
  backgroundPattern: SchedulerEventBackgroundPattern
  readonly: boolean
}

const eventTypes: EventType[] = [
  {
    id: 'work',
    label: 'Schedule',
    description: 'Edit this task or drag it to change the time.',
    title: 'Schedule',
    color: '#1677ff',
    backgroundColor: '#e6f4ff',
    backgroundPattern: 'solid',
    readonly: false,
  },
  {
    id: 'meeting',
    label: 'Meeting',
    description: 'A dotted background identifies collaboration and communication events.',
    title: 'Meeting',
    color: '#d48806',
    backgroundColor: '#fffbe6',
    backgroundPattern: 'dots',
    readonly: false,
  },
  {
    id: 'rest',
    label: 'Rest',
    description: 'Breaks are locked by default and cannot be moved or edited after saving.',
    title: 'Rest',
    color: '#00a854',
    backgroundColor: '#f0fff4',
    backgroundPattern: 'diagonal-stripes',
    readonly: true,
  },
  {
    id: 'blocked',
    label: 'Unavailable time slots',
    description: 'Reserve time for shutdowns or closures. Read only by default.',
    title: 'Unavailable time slots',
    color: '#722ed1',
    backgroundColor: '#f9f0ff',
    backgroundPattern: 'crosshatch',
    readonly: true,
  },
]

const seedEvents: SchedulerEvent[] = [
  createEvent('work', 'work-1', 'Requirements review', '09:00', '10:30'),
  createEvent('meeting', 'meeting-1', 'Weekly project meeting', '10:00', '11:30'),
  createEvent('rest', 'rest-1', 'Zhiqiang Zhang Rest', '13:00', '15:00'),
  createEvent('blocked', 'blocked-1', 'Meeting room maintenance', '15:30', '17:30'),
]
function createEvent(typeId: string, id: string, title: string, start: string, end: string): SchedulerEvent {
  const event: SchedulerEvent = {
    id,
    title,
    start: `2026-09-09T${start}:00`,
    end: `2026-09-09T${end}:00`,
    resourceIds: [],
  }
  applyType(event, typeId, false)
  return event
}

function typeOf(event: SchedulerEvent): EventType {
  return eventTypes.find((type) => type.id === event.metadata?.typeId) ?? eventTypes[0]
}

function applyType(event: SchedulerEvent, value: unknown, suggestTitle = true) {
  const previous = typeOf(event)
  const type = eventTypes.find((item) => item.id === value) ?? eventTypes[0]
  const replaceTitle = suggestTitle && (!event.title.trim() || event.title === previous.title)
  event.color = type.color
  event.backgroundColor = type.backgroundColor
  event.backgroundPattern = type.backgroundPattern
  event.metadata = { ...event.metadata, typeId: type.id }
  event.readonly = type.readonly
  if (replaceTitle) event.title = type.title
}

function prepareAndSave(event: SchedulerEvent, save: (event?: SchedulerEvent) => void) {
  const type = typeOf(event)
  event.color ??= type.color
  event.backgroundColor ??= type.backgroundColor
  event.backgroundPattern ??= type.backgroundPattern
  event.metadata = {
    ...event.metadata,
    typeId: type.id,
    clientRequestId: `demo-${Date.now()}`,
  }
  save(event)
}

function previewStyle(event: SchedulerEvent) {
  const color = event.color ?? '#1677ff'
  const background = event.backgroundColor ?? '#e6f4ff'
  const pattern = event.backgroundPattern
  const images: Record<SchedulerEventBackgroundPattern, string> = {
    solid: `linear-gradient(${background}, ${background})`,
    'diagonal-stripes': `repeating-linear-gradient(135deg, transparent 0 8px, color-mix(in srgb, ${color} 18%, transparent) 8px 16px)`,
    dots: `radial-gradient(circle, color-mix(in srgb, ${color} 28%, transparent) 1.5px, transparent 1.5px)`,
    crosshatch: `repeating-linear-gradient(45deg, transparent 0 9px, color-mix(in srgb, ${color} 14%, transparent) 9px 11px), repeating-linear-gradient(-45deg, transparent 0 9px, color-mix(in srgb, ${color} 14%, transparent) 9px 11px)`,
  }
  return {
    color,
    backgroundColor: background,
    backgroundImage: images[pattern ?? 'solid'],
    backgroundSize: pattern === 'dots' ? '10px 10px' : undefined,
    borderColor: color,
  }
}

function EventForm({ action, event, readonly, pending, errorMessage, save, remove, close }: SchedulerEditorControls) {
  const [draft, setDraft] = useState(() => cloneSchedulerEvent(event));
  const disabled = readonly || pending;
  const type = typeOf(draft);
  return <>
    <h3 style={{ fontSize: "1.35rem", lineHeight: 1.25, fontWeight: 600 }}>{action === "create" ? "Add event" : "Edit event"}</h3>
    {errorMessage && <CAlert status="danger">{errorMessage}</CAlert>}
    <CForm layout="vertical" onSubmit={() => prepareAndSave(cloneSchedulerEvent(draft), save)}>
      <CFormItem label="Event type">
        <CSelect value={type.id} disabled={disabled}
          options={eventTypes.map(t => ({ value: t.id, label: t.label + " · " + (t.readonly ? "Read only by default" : "Editable by default") }))}
          onValueChange={value => { const next = cloneSchedulerEvent(draft); applyType(next, value); setDraft(next); }} />
      </CFormItem>
      <div style={{ display: "grid", gap: 4, marginBottom: 16, padding: "12px 14px", border: "1px solid", borderRadius: 8, ...previewStyle(draft) }}>
        <strong>{type.label}</strong><span style={{ fontSize: 12, opacity: 0.75 }}>{type.description}</span>
      </div>
      <CFormItem label="Title"><CInput value={draft.title} placeholder="Enter event title" disabled={disabled}
        onValueChange={title => setDraft({ ...draft, title: title ?? "" })} /></CFormItem>
      <CFormItem label="Start time"><CDate style={{ width: "100%" }} value={draft.start == null ? undefined : schedulerDate(draft.start)}
        showTime valueFormat="Date" disabled={disabled} onValueChange={start => setDraft({ ...draft, start: start instanceof Date ? start : undefined })} /></CFormItem>
      <CFormItem label="End time"><CDate style={{ width: "100%" }} value={draft.end == null ? undefined : schedulerDate(draft.end)}
        showTime valueFormat="Date" disabled={disabled} onValueChange={end => setDraft({ ...draft, end: end instanceof Date ? end : undefined })} /></CFormItem>
      <CFormItem><CCheckbox checked={!draft.readonly} disabled={disabled} onValueChange={checked => setDraft({ ...draft, readonly: checked !== true })}>Allow editing and dragging after creation</CCheckbox></CFormItem>
      <CSpace>
        <CButton disabled={pending} onClick={close}>Cancel</CButton>
        {action === "edit" && !readonly && <CButton status="danger" disabled={pending} onClick={remove}>Remove</CButton>}
        {!readonly && <CButton status="primary" htmlType="submit" loading={pending}>Save event</CButton>}
      </CSpace>
    </CForm>
  </>;
}

export default function SchedulerCustomEvent() {
  const database = useRef(seedEvents);
  const failSave = useRef(false);
  const [reject, setReject] = useState(false);
  const [events, setEvents] = useState<SchedulerEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("Loading from Mock API Load…");
  const [lastRequest, setLastRequest] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      const items = database.current.map(cloneSchedulerEvent);
      setEvents(items);
      setLoading(false);
      setStatus(`Loaded ${items.length} events`);
    }, 300);
    return () => clearTimeout(timer);
  }, []);
  const saveToMockServer: SchedulerBeforeChange = async context => {
    setLastRequest(JSON.stringify({ method: "PUT", url: "/api/scheduler/events", change: context.type, event: context.event, events: context.value }, null, 2));
    setStatus("Submitting metadata and event data…");
    await new Promise(resolve => setTimeout(resolve, 500));
    if (failSave.current) {
      setStatus("Mock API: Save rejected");
      throw new Error("Mock API: Save rejected");
    }
    database.current = context.value.map(cloneSchedulerEvent);
    setStatus(`Saved · revision ${Date.now()}`);
    return true;
  };
  return <CConfigProvider locale={cedarEnUS}>
    <CAlert>Work, meetings, breaks and unavailable slots are all Demo user-defined business types rather than Scheduler built-in values. Select a type when creating an item. Your app maps title suggestions, appearance and permissions.</CAlert>
    <CSpace><CCheckbox checked={reject} onValueChange={value => { failSave.current = value === true; setReject(failSave.current); }}>Simulate server save failure</CCheckbox><span>{status}</span></CSpace>
    <CLoading loading={loading} style={{ display: "block" }}>
      <CScheduler value={events} onValueChange={setEvents} readOnly={loading} defaultDate="2026-09-09" defaultMode="week"
        resources={resources} beforeChange={saveToMockServer}
        renderEvent={event => <><span>{event.title}</span><CTag size="sm" status={event.readonly ? "default" : "info"}>{typeOf(event).label} · {event.readonly ? "Read only" : "Editable"}</CTag></>}
        renderEditor={controls => <EventForm key={controls.event.id} {...controls} />} />
    </CLoading>
    <CCollapse style={{ marginTop: 12 }}><CCollapseItem name="request" title="View latest Mock API Request">
      <pre style={{ maxHeight: 260, overflow: "auto", padding: 12, borderRadius: 8, background: "var(--c-sys-color-surface-muted)", fontSize: 12 }}>{lastRequest || "Not submitted"}</pre>
    </CCollapseItem></CCollapse>
  </CConfigProvider>;
}
