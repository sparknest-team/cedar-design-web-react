import { useEffect, useRef, useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import { cloneSchedulerEvent, schedulerDate, type SchedulerResource, type SchedulerEvent, type SchedulerEventBackgroundPattern } from "@cedar-design/ui-react/scheduler/core";
import type { SchedulerBeforeChange, SchedulerEditorControls } from "@cedar-design/ui-react/scheduler";

const resources: SchedulerResource[] = [
  { id: "design", label: "林夏 · 设计" },
  { id: "frontend", label: "陈舟 · 前端" },
  { id: "backend", label: "许然 · 后端" },
];
type EventType = {
  id: string;
  label: string;
  description: string;
  title: string;
  color: string;
  backgroundColor: string;
  backgroundPattern: SchedulerEventBackgroundPattern;
  readonly: boolean;
};

const eventTypes: EventType[] = [
  {
    id: "work",
    label: "工作安排",
    description: "普通任务，可继续编辑和拖拽调整时间。",
    title: "工作安排",
    color: "#1677ff",
    backgroundColor: "#e6f4ff",
    backgroundPattern: "solid",
    readonly: false,
  },
  {
    id: "meeting",
    label: "会议",
    description: "用圆点背景区分协作和沟通类日程。",
    title: "会议",
    color: "#d48806",
    backgroundColor: "#fffbe6",
    backgroundPattern: "dots",
    readonly: false,
  },
  {
    id: "rest",
    label: "休息",
    description: "休息时段默认锁定，保存后不允许修改或拖拽。",
    title: "休息",
    color: "#00a854",
    backgroundColor: "#f0fff4",
    backgroundPattern: "diagonal-stripes",
    readonly: true,
  },
  {
    id: "blocked",
    label: "不可用时段",
    description: "用于停机、封场等占用，默认只读。",
    title: "不可用时段",
    color: "#722ed1",
    backgroundColor: "#f9f0ff",
    backgroundPattern: "crosshatch",
    readonly: true,
  },
];

const seedEvents: SchedulerEvent[] = [
  createEvent("work", "work-1", "需求评审", "09:00", "10:30"),
  createEvent("meeting", "meeting-1", "项目周会", "10:00", "11:30"),
  createEvent("rest", "rest-1", "张志强 休息", "13:00", "15:00"),
  createEvent("blocked", "blocked-1", "会议室维护", "15:30", "17:30"),
];
function createEvent(
  typeId: string,
  id: string,
  title: string,
  start: string,
  end: string,
): SchedulerEvent {
  const event: SchedulerEvent = {
    id,
    title,
    start: `2026-09-09T${start}:00`,
    end: `2026-09-09T${end}:00`,
    resourceIds: [],
  };
  applyType(event, typeId, false);
  return event;
}

function typeOf(event: SchedulerEvent): EventType {
  return (
    eventTypes.find((type) => type.id === event.metadata?.typeId) ??
    eventTypes[0]
  );
}

function applyType(event: SchedulerEvent, value: unknown, suggestTitle = true) {
  const previous = typeOf(event);
  const type = eventTypes.find((item) => item.id === value) ?? eventTypes[0];
  const replaceTitle =
    suggestTitle && (!event.title.trim() || event.title === previous.title);
  event.color = type.color;
  event.backgroundColor = type.backgroundColor;
  event.backgroundPattern = type.backgroundPattern;
  event.metadata = { ...event.metadata, typeId: type.id };
  event.readonly = type.readonly;
  if (replaceTitle) event.title = type.title;
}

function prepareAndSave(
  event: SchedulerEvent,
  save: (event?: SchedulerEvent) => void,
) {
  const type = typeOf(event);
  event.color ??= type.color;
  event.backgroundColor ??= type.backgroundColor;
  event.backgroundPattern ??= type.backgroundPattern;
  event.metadata = {
    ...event.metadata,
    typeId: type.id,
    clientRequestId: `demo-${Date.now()}`,
  };
  save(event);
}

function previewStyle(event: SchedulerEvent) {
  const color = event.color ?? "#1677ff";
  const background = event.backgroundColor ?? "#e6f4ff";
  const pattern = event.backgroundPattern;
  const images: Record<SchedulerEventBackgroundPattern, string> = {
    solid: `linear-gradient(${background}, ${background})`,
    "diagonal-stripes": `repeating-linear-gradient(135deg, transparent 0 8px, color-mix(in srgb, ${color} 18%, transparent) 8px 16px)`,
    dots: `radial-gradient(circle, color-mix(in srgb, ${color} 28%, transparent) 1.5px, transparent 1.5px)`,
    crosshatch: `repeating-linear-gradient(45deg, transparent 0 9px, color-mix(in srgb, ${color} 14%, transparent) 9px 11px), repeating-linear-gradient(-45deg, transparent 0 9px, color-mix(in srgb, ${color} 14%, transparent) 9px 11px)`,
  };
  return {
    color,
    backgroundColor: background,
    backgroundImage: images[pattern ?? "solid"],
    backgroundSize: pattern === "dots" ? "10px 10px" : undefined,
    borderColor: color,
  };
}

function EventForm({ action, event, readonly, pending, errorMessage, save, remove, close }: SchedulerEditorControls) {
  const [draft, setDraft] = useState(() => cloneSchedulerEvent(event));
  const disabled = readonly || pending;
  const type = typeOf(draft);
  return <>
    <h3 style={{ fontSize: "1.35rem", lineHeight: 1.25, fontWeight: 600 }}>{action === "create" ? "新增日程" : "编辑日程"}</h3>
    {errorMessage && <CAlert status="danger">{errorMessage}</CAlert>}
    <CForm layout="vertical" onSubmit={() => prepareAndSave(cloneSchedulerEvent(draft), save)}>
      <CFormItem label="日程类型">
        <CSelect value={type.id} disabled={disabled}
          options={eventTypes.map(t => ({ value: t.id, label: t.label + " · " + (t.readonly ? "默认只读" : "默认可编辑") }))}
          onValueChange={value => { const next = cloneSchedulerEvent(draft); applyType(next, value); setDraft(next); }} />
      </CFormItem>
      <div style={{ display: "grid", gap: 4, marginBottom: 16, padding: "12px 14px", border: "1px solid", borderRadius: 8, ...previewStyle(draft) }}>
        <strong>{type.label}</strong><span style={{ fontSize: 12, opacity: 0.75 }}>{type.description}</span>
      </div>
      <CFormItem label="标题"><CInput value={draft.title} placeholder="请输入日程标题" disabled={disabled}
        onValueChange={title => setDraft({ ...draft, title: title ?? "" })} /></CFormItem>
      <CFormItem label="开始时间"><CDate style={{ width: "100%" }} value={draft.start == null ? undefined : schedulerDate(draft.start)}
        showTime valueFormat="Date" disabled={disabled} onValueChange={start => setDraft({ ...draft, start: start instanceof Date ? start : undefined })} /></CFormItem>
      <CFormItem label="结束时间"><CDate style={{ width: "100%" }} value={draft.end == null ? undefined : schedulerDate(draft.end)}
        showTime valueFormat="Date" disabled={disabled} onValueChange={end => setDraft({ ...draft, end: end instanceof Date ? end : undefined })} /></CFormItem>
      <CFormItem><CCheckbox checked={!draft.readonly} disabled={disabled} onValueChange={checked => setDraft({ ...draft, readonly: checked !== true })}>创建后允许修改和拖拽</CCheckbox></CFormItem>
      <CSpace>
        <CButton disabled={pending} onClick={close}>取消</CButton>
        {action === "edit" && !readonly && <CButton status="danger" disabled={pending} onClick={remove}>删除</CButton>}
        {!readonly && <CButton status="primary" htmlType="submit" loading={pending}>保存日程</CButton>}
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
  const [status, setStatus] = useState("正在从 Mock API 加载…");
  const [lastRequest, setLastRequest] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      const items = database.current.map(cloneSchedulerEvent);
      setEvents(items);
      setLoading(false);
      setStatus(`已加载 ${items.length} 条日程`);
    }, 300);
    return () => clearTimeout(timer);
  }, []);
  const saveToMockServer: SchedulerBeforeChange = async context => {
    setLastRequest(JSON.stringify({ method: "PUT", url: "/api/scheduler/events", change: context.type, event: context.event, events: context.value }, null, 2));
    setStatus("正在提交 metadata 和日程数据…");
    await new Promise(resolve => setTimeout(resolve, 500));
    if (failSave.current) {
      setStatus("Mock API：保存被拒绝");
      throw new Error("Mock API：保存被拒绝");
    }
    database.current = context.value.map(cloneSchedulerEvent);
    setStatus(`保存成功 · revision ${Date.now()}`);
    return true;
  };
  return <CConfigProvider locale={cedarZhCN}>
    <CAlert>这里的工作、会议、休息和不可用时段都是 Demo 自己定义的业务类型，并非 Scheduler 内置枚举。新增时可选择类型，由业务配置映射标题建议、外观和默认权限。</CAlert>
    <CSpace><CCheckbox checked={reject} onValueChange={value => { failSave.current = value === true; setReject(failSave.current); }}>模拟后端保存失败</CCheckbox><span>{status}</span></CSpace>
    <CLoading loading={loading} style={{ display: "block" }}>
      <CScheduler value={events} onValueChange={setEvents} readOnly={loading} defaultDate="2026-09-09" defaultMode="week"
        resources={resources} beforeChange={saveToMockServer}
        renderEvent={event => <><span>{event.title}</span><CTag size="sm" status={event.readonly ? "default" : "info"}>{typeOf(event).label} · {event.readonly ? "只读" : "可编辑"}</CTag></>}
        renderEditor={controls => <EventForm key={controls.event.id} {...controls} />} />
    </CLoading>
    <CCollapse style={{ marginTop: 12 }}><CCollapseItem name="request" title="查看最近一次 Mock API 请求">
      <pre style={{ maxHeight: 260, overflow: "auto", padding: 12, borderRadius: 8, background: "var(--c-sys-color-surface-muted)", fontSize: 12 }}>{lastRequest || "尚未提交"}</pre>
    </CCollapseItem></CCollapse>
  </CConfigProvider>;
}
