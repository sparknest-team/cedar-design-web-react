import { useEffect, useMemo, useRef, useState, type DragEvent } from "react";
import type { SchedulerEditorRequest } from "@cedar-design/ui-react/scheduler";
import {
  addSchedulerDays, schedulerDate, schedulerDateKey, schedulerDay,
  type SchedulerChangeContext, type SchedulerEvent, type SchedulerEventLayout, type SchedulerResource,
} from "@cedar-design/ui-react/scheduler/core";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

interface WorkbenchResource extends SchedulerResource {
  dimensionId: 'person' | 'device'
  account?: string
  background: string
  skills?: string[]
  managers?: string[]
}

interface WorkbenchTask {
  id: string
  title: string
  deviceId: string
  skill: string
  people: number
  minutes: number
  deadline: string
  source: string
}

interface WorkbenchPunch {
  id: string
  personId: string
  deviceId: string
  start: string
  end: string
}

interface WorkbenchOrder {
  id: string
  version: number
  personId: string
  taskIds: string[]
  start: string
  end: string
  kind: 'work' | 'rest'
  status: 'planned' | 'active' | 'submit' | 'review' | 'closed'
  allDay?: boolean
  rejected?: boolean
  punchIds: string[]
}

interface WorkbenchData {
  resources: WorkbenchResource[]
  tasks: WorkbenchTask[]
  orders: WorkbenchOrder[]
  punches: WorkbenchPunch[]
}

const copyData = <T,>(value: T): T => JSON.parse(JSON.stringify(value))

function weekStart(value: Date) {
  return addSchedulerDays(schedulerDay(value), -((value.getDay() + 6) % 7))
}

function weekLabel(value: Date) {
  const start = weekStart(value),
    end = addSchedulerDays(start, 6)
  const thursday = addSchedulerDays(start, 3)
  const first = weekStart(new Date(thursday.getFullYear(), 0, 4))
  // UTC calendar dates avoid DST skew in ISO week numbering.
  const utc = (date: Date) => Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const week = Math.round((utc(start) - utc(first)) / 604800000) + 1
  return `${start.getFullYear()} year ${start.getMonth() + 1} Month ${start.getDate()} Day – ${end.getMonth() + 1} Month ${end.getDate()} day (number ${week} Week)`
}

function orderTasks(order: WorkbenchOrder, data: WorkbenchData) {
  return order.taskIds
    .map((id) => data.tasks.find((task) => task.id === id))
    .filter((task): task is WorkbenchTask => !!task)
}

function orderEnd(start: string, tasks: WorkbenchTask[]) {
  return new Date(+new Date(start) + tasks.reduce((sum, task) => sum + task.minutes, 0) * 60000).toISOString()
}

const workbenchLayout: SchedulerEventLayout = ({ column, columns }) => {
  const left = (column * 0.9) / columns
  return {
    left,
    width: Math.min(0.9, Math.max(0.45, 1 - columns * 0.1), 0.9 - left),
  }
}

function projectWorkbench(data: WorkbenchData, selected: readonly string[]): SchedulerEvent[] {
  return data.orders.flatMap((order) => {
    const tasks = orderTasks(order, data)
    const owners = data.resources.filter(
      (resource) =>
        selected.includes(resource.id) &&
        (resource.id === order.personId || tasks.some((task) => task.deviceId === resource.id)),
    )
    const punches = data.punches.filter((punch) => order.punchIds.includes(punch.id))
    const closed = order.status === 'closed'
    const start =
      closed && punches.length ? Math.min(...punches.map((p) => +new Date(p.start))) : +new Date(order.start)
    const end = closed && punches.length ? Math.max(...punches.map((p) => +new Date(p.end))) : +new Date(order.end)
    const acrossDays = schedulerDateKey(new Date(start)) !== schedulerDateKey(new Date(end - 1))
    const allDay = !!order.allDay || acrossDays
    const total = tasks.reduce((sum, task) => sum + task.minutes, 0)
    const blocks: { task?: WorkbenchTask; start: number; end: number }[] = []
    if (allDay || order.kind === 'rest' || !tasks.length) blocks.push({ start, end })
    else {
      let cursor = start
      tasks.forEach((task, index) => {
        const next =
          index === tasks.length - 1
            ? end
            : cursor + (closed ? ((end - start) * task.minutes) / total : task.minutes * 60000)
        blocks.push({ task, start: cursor, end: next })
        cursor = next
      })
    }
    return owners.flatMap((owner) => {
      const visible = blocks.filter(
        (block) => !block.task || owner.dimensionId === 'person' || block.task.deviceId === owner.id,
      )
      return visible.map((block, index): SchedulerEvent => ({
        id: JSON.stringify([order.id, owner.id, block.task?.id ?? 'order']),
        layoutGroupId: JSON.stringify([order.id, owner.id]),
        title: order.kind === 'rest' ? `${owner.label} Rest` : (block.task?.title ?? `Attendance record ${order.id}`),
        start: allDay ? schedulerDateKey(new Date(start)) : new Date(block.start).toISOString(),
        end: allDay
          ? schedulerDateKey(addSchedulerDays(schedulerDay(new Date(end - 1)), 1))
          : new Date(block.end).toISOString(),
        allDay,
        resourceIds: [order.personId, ...new Set(tasks.map((task) => task.deviceId))],
        color: owner.color,
        accentColor: order.rejected ? '#c43d4a' : owner.color,
        backgroundColor: owner.background,
        backgroundPattern: order.kind === 'rest' ? 'diagonal-stripes' : 'solid',
        readonly: closed || order.kind === 'rest',
        resizable: false,
        metadata: {
          orderId: order.id,
          taskId: block.task?.id,
          ownerId: owner.id,
          version: order.version,
          kind: order.kind,
          closed,
          edge:
            visible.length === 1 ? 'single' : index === 0 ? 'first' : index === visible.length - 1 ? 'last' : 'middle',
          counterpart:
            owner.dimensionId === 'person'
              ? (data.resources.find((r) => r.id === block.task?.deviceId)?.label ?? '')
              : (data.resources.find((r) => r.id === order.personId)?.label ?? ''),
        },
      }))
    })
  })
}

function moveWorkbenchOrder(data: WorkbenchData, event: SchedulerEvent, previous: SchedulerEvent) {
  const current = data.orders.find((order) => order.id === event.metadata?.orderId)
  if (!current || event.start == null || previous.start == null)
    throw new Error('Event no longer exists. Refresh to continue.')
  const draft = copyData(current)
  const delta = +new Date(event.start) - +new Date(previous.start)
  draft.start = new Date(+new Date(current.start) + delta).toISOString()
  draft.end = current.allDay
    ? new Date(+new Date(current.end) + delta).toISOString()
    : orderEnd(draft.start, orderTasks(draft, data))
  draft.version = Number(event.metadata?.version)
  return draft
}

function remainingDays(task: WorkbenchTask, now: Date) {
  const a = schedulerDay(task.deadline),
    b = schedulerDay(now)
  return Math.round(
    (Date.UTC(a.getFullYear(), a.getMonth(), a.getDate()) - Date.UTC(b.getFullYear(), b.getMonth(), b.getDate())) /
      86400000,
  )
}

function pendingWorkbenchTasks(data: WorkbenchData, now: Date) {
  const assigned = new Set(data.orders.flatMap((order) => order.taskIds))
  return data.tasks
    .filter((task) => !assigned.has(task.id))
    .sort((a, b) => remainingDays(a, now) - remainingDays(b, now) || a.id.localeCompare(b.id))
}

function nearestPunch(task: WorkbenchTask, start: string, punches: WorkbenchPunch[]) {
  return punches
    .filter((punch) => punch.deviceId === task.deviceId)
    .sort(
      (a, b) => Math.abs(+new Date(a.start) - +new Date(start)) - Math.abs(+new Date(b.start) - +new Date(start)),
    )[0]?.id
}

function createWorkbenchMock(today = new Date()): WorkbenchData {
  const monday = weekStart(today)
  const at = (days: number, hours = 9, minutes = 0) => {
    const date = addSchedulerDays(monday, days)
    date.setHours(hours, minutes, 0, 0)
    return date.toISOString()
  }
  const deadline = (days: number) => schedulerDateKey(addSchedulerDays(today, days))
  const resources: WorkbenchResource[] = [
    {
      id: 'me',
      label: 'Shuai Meng',
      account: 'shuai.meng',
      dimensionId: 'person',
      color: '#466caa',
      background: '#e7eef9',
      skills: ['Inspection', 'Battery', 'Alert'],
    },
    {
      id: 'li',
      label: 'Weidong Li',
      account: 'weidong.li',
      dimensionId: 'person',
      color: '#ad813c',
      background: '#faf1df',
      skills: ['Inspection', 'Battery'],
    },
    {
      id: 'zhang',
      label: 'Zhiqiang Zhang',
      account: 'zhiqiang.zhang',
      dimensionId: 'person',
      color: '#4b8d70',
      background: '#e6f4eb',
      skills: ['Inspection', 'Alert'],
    },
    {
      id: 'station-a',
      label: 'Shanghai Xuhui Station',
      dimensionId: 'device',
      color: '#8670ac',
      background: '#efeaf7',
      managers: ['me', 'li'],
    },
    {
      id: 'station-b',
      label: 'Shanghai Xinzhuang Station',
      dimensionId: 'device',
      color: '#a1657e',
      background: '#f8e9ef',
      managers: ['me', 'zhang'],
    },
    {
      id: 'station-c',
      label: 'Shanghai Hongqiao Station',
      dimensionId: 'device',
      color: '#458c98',
      background: '#e4f2f5',
      managers: ['li', 'zhang'],
    },
  ]
  const tasks: WorkbenchTask[] = Array.from({ length: 15 }, (_, index) => ({
    id: `WO-${101 + index}`,
    title: [
      'Monthly inspection',
      'Bimonthly inspection',
      'Inspect battery scratches',
      'Alert handling',
      'Equipment inspection',
    ][index % 5],
    deviceId: index < 4 ? 'station-a' : index < 7 ? 'station-b' : `station-${['a', 'b', 'c'][index % 3]}`,
    skill: index % 5 === 2 ? 'Battery' : index % 5 === 3 ? 'Alert' : 'Inspection',
    people: 1,
    minutes: [60, 90, 45, 30][index % 4],
    deadline: deadline(index < 7 ? 3 : [-2, 0, 2, 6][index % 4]),
    source: ['Inspection plan', 'Create manually', 'System alert'][index % 3],
  }))
  const order = (
    id: string,
    personId: string,
    taskIds: string[],
    days: number,
    hour: number,
    extra: Partial<WorkbenchOrder> = {},
  ): WorkbenchOrder => ({
    id,
    version: 1,
    personId,
    taskIds,
    kind: 'work',
    status: 'planned',
    start: at(days, hour),
    end: orderEnd(
      at(days, hour),
      tasks.filter((task) => taskIds.includes(task.id)),
    ),
    punchIds: [],
    ...extra,
  })
  const day = (today.getDay() + 6) % 7
  const punches: WorkbenchPunch[] = [
    {
      id: 'punch-1',
      personId: 'me',
      deviceId: 'station-a',
      start: at(day, 8, 12),
      end: at(day, 10, 41),
    },
    {
      id: 'punch-2',
      personId: 'me',
      deviceId: 'station-a',
      start: at(day, 13, 3),
      end: at(day, 14, 30),
    },
    {
      id: 'punch-3',
      personId: 'li',
      deviceId: 'station-b',
      start: at(day, 8, 40),
      end: at(day, 10, 5),
    },
  ]
  const orders = [
    order('ATT-101', 'me', ['WO-101', 'WO-102'], day, 9),
    order('ATT-102', 'me', ['WO-103'], day, 10, {
      rejected: true,
      status: 'active',
    }),
    order('ATT-103', 'me', ['WO-104'], day, 8, {
      status: 'closed',
      punchIds: ['punch-1'],
    }),
    order('ATT-104', 'li', ['WO-105', 'WO-106'], 7, 9),
    order('ATT-105', 'me', ['WO-107'], 1, 0, { allDay: true, end: at(3, 0) }),
    ...[0, 2, 4].map((d, index) =>
      order(`REST-${index}`, ['me', 'li', 'zhang'][index], [], d, 13, {
        kind: 'rest',
        end: at(d, 17),
      }),
    ),
  ]
  return { resources, tasks, orders, punches }
}

interface SaveOptions {
  role: 'dispatcher' | 'viewer'
  fail?: boolean
  conflict?: boolean
}

interface SaveResult {
  data: WorkbenchData
  warnings: string[]
}

function createWorkbenchApi(seed: WorkbenchData, delay = 180) {
  let data = copyData(seed)
  const validate = (draft: WorkbenchOrder, options: SaveOptions, remove = false, manual?: WorkbenchPunch) => {
    if (options.role !== 'dispatcher') throw new Error('This account has view-only access.')
    const old = data.orders.find((order) => order.id === draft.id)
    if ((old?.version ?? 0) !== draft.version) throw new Error('Version out of date. Reload before editing.')
    if (old?.status === 'closed' || old?.kind === 'rest')
      throw new Error('Completed events and breaks cannot be edited.')
    if (remove) return []
    if (draft.kind !== 'work') throw new Error('Break records come from the scheduling system.')
    if (!draft.taskIds.length || new Set(draft.taskIds).size !== draft.taskIds.length)
      throw new Error('Select tasks without duplicates.')
    const tasks = orderTasks(draft, data)
    if (tasks.length !== draft.taskIds.length) throw new Error('Task no longer exists.')
    if (new Set(tasks.map((task) => task.deviceId)).size !== 1)
      throw new Error('An attendance record can contain tasks for only one device.')
    if (data.orders.some((order) => order.id !== draft.id && order.taskIds.some((id) => draft.taskIds.includes(id))))
      throw new Error('Another attendance record already includes this task. Refresh to continue.')
    const person = data.resources.find(
      (resource) => resource.id === draft.personId && resource.dimensionId === 'person',
    )
    if (!person || tasks.some((task) => !person.skills?.includes(task.skill)))
      throw new Error('Assignee lacks the required skill.')
    if (
      !Number.isFinite(+new Date(draft.start)) ||
      !Number.isFinite(+new Date(draft.end)) ||
      +new Date(draft.end) <= +new Date(draft.start)
    )
      throw new Error('Invalid start or end time')
    if (!draft.allDay && draft.end !== orderEnd(draft.start, tasks))
      throw new Error('Calculate the end time using standard working hours.')
    if (draft.status === 'closed') {
      const records = [...data.punches, ...(manual ? [manual] : [])].filter((punch) =>
        draft.punchIds.includes(punch.id),
      )
      if (
        !records.length ||
        records.length !== new Set(draft.punchIds).size ||
        records.some(
          (punch) =>
            punch.personId !== draft.personId ||
            punch.deviceId !== tasks[0].deviceId ||
            !Number.isFinite(+new Date(punch.start)) ||
            !Number.isFinite(+new Date(punch.end)) ||
            +new Date(punch.end) <= +new Date(punch.start),
        )
      )
        throw new Error('Link valid sign-in and sign-out records for this assignee and device.')
      if (manual && data.punches.some((punch) => punch.id === manual.id)) throw new Error('Check-in already exists.')
    }
    const warnings: string[] = []
    if (
      data.orders.some(
        (order) =>
          order.id !== draft.id &&
          order.personId === draft.personId &&
          +new Date(order.start) < +new Date(draft.end) &&
          +new Date(order.end) > +new Date(draft.start),
      )
    )
      warnings.push('Assignments overlap. This assignment has been retained.')
    const minutes =
      tasks.reduce((sum, task) => sum + task.minutes, 0) +
      data.orders
        .filter(
          (order) =>
            order.id !== draft.id &&
            order.personId === draft.personId &&
            schedulerDateKey(order.start) === schedulerDateKey(draft.start),
        )
        .reduce((sum, order) => sum + orderTasks(order, data).reduce((total, task) => total + task.minutes, 0), 0)
    if (minutes > 480) warnings.push('Daily schedule exceeds 8 hours. Assignment retained.')
    if (tasks.some((task) => schedulerDateKey(draft.start) > task.deadline))
      warnings.push('Scheduled after the task deadline. Assignment retained.')
    return warnings
  }
  async function prepare(draftInput: WorkbenchOrder, options: SaveOptions, remove = false, manual?: WorkbenchPunch) {
    const draft = copyData(draftInput),
      record = manual ? copyData(manual) : undefined
    await new Promise((resolve) => setTimeout(resolve, delay))
    if (options.fail) throw new Error('Save failed. Draft and selection retained.')
    if (options.conflict) {
      const old = data.orders.find((order) => order.id === draft.id)
      if (old) old.version++
      throw new Error('Version out of date. Reload before editing.')
    }
    validate(draft, options, remove, record)
    // Commit only after Scheduler accepts the gesture; a canceled/stale gesture has no server side effect.
    return (): SaveResult => {
      const warnings = validate(draft, options, remove, record)
      const next = copyData(data)
      next.orders = next.orders.filter((order) => order.id !== draft.id)
      if (!remove) next.orders.push({ ...draft, version: draft.version + 1 })
      if (record) next.punches.push(record)
      data = next
      return { data: copyData(data), warnings }
    }
  }
  return {
    load: () => copyData(data),
    prepare,
    save: async (draft: WorkbenchOrder, options: SaveOptions, remove = false, manual?: WorkbenchPunch) =>
      (await prepare(draft, options, remove, manual))(),
  }
}


function formatTime(value: string) {
  return new Date(value).toLocaleString("en-US", { month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false });
}
function WorkbenchPunches({ data, task, start }: { data: WorkbenchData; task: WorkbenchTask; start: string }) {
  const list = useRef<HTMLDivElement>(null);
  const records = data.punches.filter(item => item.deviceId === task.deviceId).sort((a, b) => a.start.localeCompare(b.start));
  const nearest = nearestPunch(task, start, records);
  return <CPopover trigger={["hover", "focus"]} placement="right-start" title="Equipment check-ins" onOpenChange={open => {
    if (open) requestAnimationFrame(() => {
      const item = list.current?.querySelector<HTMLElement>('[data-nearest="true"]');
      if (item && list.current) list.current.scrollTop = item.offsetTop - list.current.offsetTop;
    });
  }} content={<div ref={list} className="workbench-punch-list">
    {!records.length && <CEmpty description="No check-ins" />}
    {records.map(item => <div key={item.id} data-nearest={item.id === nearest}>
      <strong>{data.resources.find(person => person.id === item.personId)?.label}</strong>
      <div>Sign in {formatTime(item.start)}</div><div>Sign out {formatTime(item.end)}</div>
    </div>)}
  </div>}><span tabIndex={0} style={{ display: "inline-block", cursor: "help" }}>
    {task.title} · {task.skill} / {task.people} people / {task.minutes} minutes
  </span></CPopover>;
}
function toggle(values: string[], id: string, checked: boolean) {
  return checked ? [...new Set([...values, id])] : values.filter(value => value !== id);
}
export default function TaskWorkbench() {
  const host = useRef<HTMLDivElement>(null);
  const [navigationOpen, setNavigationOpen] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [today] = useState(() => new Date());
  const [api] = useState(() => createWorkbenchApi(createWorkbenchMock(today)));
  const [data, setData] = useState(api.load);
  const [date, setDate] = useState(today);
  const { resources, tasks, orders } = data;
  const resource = (id: string) => resources.find(item => item.id === id);
  const label = (id: string) => resource(id)?.label ?? id;
  const people = resources.filter(item => item.dimensionId === "person");
  const listed = (ids: string[]) => ids.flatMap(id => tasks.filter(task => task.id === id));
  const minutes = (ids: string[]) => listed(ids).reduce((sum, task) => sum + task.minutes, 0);
  const [viewer, setViewer] = useState(false);
  const [pending, setPending] = useState(false);
  const [owners, setOwners] = useState<string[]>(["me"]);
  const [query, setQuery] = useState("");
  const [recentOwners, setRecentOwners] = useState(["li", "station-a"]);
  const [expandedSources, setExpandedSources] = useState<Array<string | number>>(["self", "stations", "favorites", "recent", "search"]);
  const resourceGroup = (key: string, title: string, ids: string[]) => ({
    value: key,
    disabled: pending,
    label: title,
    children: ids.map(id => ({ value: key + "/" + id, label: label(id), disabled: pending, resourceId: id })),
  });
  const search = query.trim().toLowerCase();
  const sourceTree = [
    ...(search ? [resourceGroup("search", "Search results", resources.filter(resource =>
      (resource.label + " " + (resource.account ?? "")).toLowerCase().includes(search)).map(resource => resource.id))] : []),
    resourceGroup("self", "Self", ["me"]),
    resourceGroup("stations", "My station", ["station-a", "station-b"]),
    resourceGroup("favorites", "Favorite", ["station-a", "station-c"]),
    resourceGroup("recent", "Recently used", recentOwners),
  ];
  const checkedSources = sourceTree.flatMap(group => group.children.filter(node => owners.includes(node.resourceId)).map(node => node.value));
  function changeOwners(ids: string[], checked: boolean, remember = checked) {
    setOwners(current => checked ? [...new Set([...current, ...ids])] : current.filter(id => !ids.includes(id)));
    if (remember) setRecentOwners(current => [...new Set([...ids, ...current])].slice(0, 12));
  }
  const [selected, setSelected] = useState<string[]>([]);
  const [draft, setDraft] = useState<WorkbenchOrder>();
  const [lastAddedTask, setLastAddedTask] = useState<string | null>(null);
  const [ticket, setTicket] = useState<WorkbenchTask>();
  const [closing, setClosing] = useState(false);
  const opener = useRef<HTMLElement | null>(null);
  const [manualPunchEnabled, setManualPunchEnabled] = useState(false);
  const [punch, setPunch] = useState({ start: "", end: "" });
  const [reject, setReject] = useState(false);
  const [conflict, setConflict] = useState(false);
  const [lastPayload, setLastPayload] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const saving = useRef(false);
  const staged = useRef<(() => SaveResult) | undefined>(undefined);
  const dragging = useRef<string[]>([]);
  const sequence = useRef(0);
  const [noticeError, setNoticeError] = useState(false);
  const [hoverOrder, setHoverOrder] = useState("");
  const events = useMemo(() => projectWorkbench(data, owners), [data, owners]);
  const pendingTasks = pendingWorkbenchTasks(data, today);
  const draftLocked = viewer || draft?.status === "closed" || draft?.kind === "rest" || pending;
  const displayedEnd = (order: WorkbenchOrder) => order.allDay || !order.taskIds.length
    ? order.end : orderEnd(order.start, listed(order.taskIds));
  const preview = draft?.version === 0 ? {
    id: "workbench-draft", title: listed(draft.taskIds).map(task => task.title).join(", ") || "New attendance record",
    start: draft.start, end: draft.allDay || draft.taskIds.length ? displayedEnd(draft) : new Date(+new Date(draft.start) + 3600000).toISOString(),
    allDay: draft.allDay, color: resource(draft.personId)?.color, backgroundColor: resource(draft.personId)?.background,
  } : undefined;
  function options(): SaveOptions {
    setConflict(false);
    return { role: viewer ? "viewer" : "dispatcher", fail: reject, conflict };
  }
  function accept(result: SaveResult) {
    setData(result.data);
    const unassigned = new Set(pendingWorkbenchTasks(result.data, today).map(task => task.id));
    setSelected(current => current.filter(id => unassigned.has(id)));
    setNoticeError(false);
    setNotice(result.warnings.join("; ") || "Saved");
  }
  function fail(cause: unknown) {
    const message = cause instanceof Error ? cause.message : "Save failed";
    setNoticeError(true);
    setNotice(message);
    setError(message);
  }
  function edit(order: WorkbenchOrder) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setClosing(false);
    setHoverOrder("");
    setDraft(copyData(order));
    setManualPunchEnabled(false);
    setPunch({ start: order.start, end: order.end });
    setError("");
  }
  function closeEditor() {
    if (saving.current) return;
    setDraft(undefined);
    setHoverOrder("");
    requestAnimationFrame(() => { if (opener.current?.isConnected) opener.current.focus({ preventScroll: true }); });
  }
  function openRequest(request: SchedulerEditorRequest) {
    if (saving.current) return;
    if (request.action === "edit") {
      const order = orders.find(item => item.id === request.event.metadata?.orderId);
      if (order) edit(order);
      return;
    }
    if (viewer) return;
    const start = schedulerDate(request.event.start ?? date);
    if (request.source === "toolbar") start.setHours(9, 0, 0, 0);
    else if (request.source === "cell") start.setMinutes(0, 0, 0);
    const ids = request.event.metadata?.taskIds;
    const taskIds = Array.isArray(ids) ? ids.filter((id): id is string => typeof id === "string") : [...selected];
    edit({ id: `ATT-${Date.now()}-${++sequence.current}`, version: 0, personId: owners.find(id => resource(id)?.dimensionId === "person") ?? "me",
      taskIds, start: start.toISOString(), end: request.event.allDay && request.event.end != null
        ? schedulerDate(request.event.end).toISOString() : orderEnd(start.toISOString(), listed(taskIds)),
      allDay: request.event.allDay, kind: "work", status: "planned", punchIds: [] });
    dragging.current = [];
  }
  async function saveDraft(action: "save" | "close" | "remove") {
    if (!draft || draftLocked || saving.current) return;
    const order = copyData(draft);
    const remove = action === "remove" || (!!order.version && !order.taskIds.length);
    order.end = displayedEnd(order);
    let manualPunch: WorkbenchPunch | undefined;
    if (action === "close" && !remove) {
      order.status = "closed";
      if (manualPunchEnabled) {
        if (!punch.start || !punch.end) { setError("Enter sign-in and sign-out times."); return; }
        manualPunch = { id: `punch-${Date.now()}-${++sequence.current}`, personId: order.personId, deviceId: listed(order.taskIds)[0]?.deviceId ?? "",
          start: schedulerDate(punch.start).toISOString(), end: schedulerDate(punch.end).toISOString() };
        order.punchIds.push(manualPunch.id);
      }
    }
    if (await persist(order, remove, manualPunch)) closeEditor();
  }
  async function persist(order: WorkbenchOrder, remove = false, manualPunch?: WorkbenchPunch) {
    if (saving.current) return false;
    saving.current = true;
    setPending(true);
    setError("");
    setLastPayload(JSON.stringify({ operation: remove ? "remove" : "save", order, manualPunch }, null, 2));
    try {
      accept(await api.save(order, options(), remove, manualPunch));
      return true;
    } catch (cause) { fail(cause); return false; }
    finally { saving.current = false; setPending(false); }
  }
  async function prepareMove(context: SchedulerChangeContext) {
    if (!context.previous || context.type !== "move") throw new Error("Edit this in attendance details.");
    if (context.event.allDay !== context.previous.allDay) throw new Error("Change all-day events in Details.");
    const order = moveWorkbenchOrder(data, context.event, context.previous);
    setLastPayload(JSON.stringify({ operation: "move", order }, null, 2));
    staged.current = await api.prepare(order, options());
    return true;
  }
  function finishMove() {
    try { if (staged.current) accept(staged.current()); }
    catch (cause) { fail(cause); }
    finally { staged.current = undefined; dragging.current = []; }
  }
  const [deadline, setDeadline] = useState("");
  const [expandedTasks, setExpandedTasks] = useState<Array<string | number>>(resources.map(item => "pending/" + item.id));
  const pendingTree = owners.flatMap(id => {
    const owner = resource(id);
    const devices = owner?.dimensionId === "device" ? [id] : resources.filter(item => item.managers?.includes(id)).map(item => item.id);
    const children = pendingTasks.filter(task => devices.includes(task.deviceId)).map(task => ({
      value: `pending/${id}/${task.id}`, label: task.title, taskId: task.id, disabled: viewer || pending,
    }));
    return children.length ? [{ value: "pending/" + id, label: owner?.label, children, disabled: viewer || pending }] : [];
  });
  const checkedTasks = pendingTree.flatMap(group => group.children.filter(node => selected.includes(node.taskId)).map(node => node.value));
  const actual = draft && data.punches.filter(item => draft.punchIds.includes(item.id));
  const draftTasks = draft ? orderTasks(draft, data) : [];
  const readOnly = viewer || draft?.status === "closed" || draft?.kind === "rest";
  const eligiblePunches = data.punches.filter(item => item.personId === draft?.personId && item.deviceId === draftTasks[0]?.deviceId);
  const availableTasks = pendingTasks.filter(item => !draft?.taskIds.includes(item.id) && (!draftTasks.length || item.deviceId === draftTasks[0].deviceId));
  const statuses = {
  planned: 'Awaiting departure',
  active: 'Active',
  submit: 'Draft',
  review: 'Pending review',
  closed: 'Completed',
};
  function eventTime(value: SchedulerEvent["start"]) {
    return value == null ? "" : schedulerDate(value).toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: false });
  }
  function endDrag() {
    setDeadline("");
    dragging.current = [];
  }
  useEffect(() => {
    const cancel = (event: KeyboardEvent) => { if (event.key === "Escape") endDrag(); };
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    window.addEventListener("blur", endDrag);
    window.addEventListener("keydown", cancel);
    return () => {
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
      window.removeEventListener("blur", endDrag);
      window.removeEventListener("keydown", cancel);
    };
  }, []);
  function targetOrder(target: EventTarget | null) {
    if (!(target instanceof Element)) return;
    const card = target.closest<HTMLElement>("[data-order-id]") ?? target.closest("button")?.querySelector<HTMLElement>("[data-order-id]");
    return orders.find(order => order.id === card?.dataset.orderId);
  }
  function canMerge(order: WorkbenchOrder) {
    return !viewer && !saving.current && order.kind === "work" && order.status !== "closed";
  }
  function dropOnOrder(event: DragEvent) {
    const target = targetOrder(event.target);
    if (!target || !dragging.current.length) return;
    event.preventDefault();
    event.stopPropagation();
    const ids = [...dragging.current];
    endDrag();
    if (!canMerge(target)) { setNoticeError(true); setNotice("Current record cannot be merged."); return; }
    const next = copyData(target);
    next.taskIds = [...new Set([...next.taskIds, ...ids])];
    if (!next.allDay) next.end = orderEnd(next.start, orderTasks(next, data));
    void persist(next);
  }

  return (
    <CConfigProvider locale={cedarEnUS}>
      <style>{`
        .task-calendar-workbench {
          min-width: 0;
          flex: 1;
          --c-scheduler-sidebar-width: 420px;
          --c-scheduler-max-height: 650px;
          --c-scheduler-min-height: 650px;
          --c-scheduler-column-min-width: 110px;
          --c-scheduler-gap: 8px;
          --c-scheduler-padding: 10px;
        }
        .task-calendar-workbench .c-scheduler__sidebar { padding: 0; overflow: hidden; }
        .task-calendar-workbench .c-scheduler__toolbar { padding: 14px 16px; }
        .task-calendar-workbench .c-scheduler__toolbar .c-button { box-shadow: none; }
        .task-calendar-workbench .c-scheduler__time-heading { font-weight: 500; }
.task-calendar-workbench .workbench-panels {
  display: grid;
  grid-template-columns: 190px minmax(0, 1fr);
  grid-template-rows: minmax(0, 1fr);
  height: 650px;
  min-height: 0;
}
.task-calendar-workbench .source-panel,
.task-calendar-workbench .pending-panel {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  padding: 12px;
  gap: 12px;
}
.task-calendar-workbench .source-panel {
  border-right: 1px solid var(--c-sys-color-border-default);
}
.task-calendar-workbench .panel-scroll {
  min-height: 0;
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
}
.task-calendar-workbench .source-object {
  color: var(--c-sys-color-content-primary);
  position: relative;
  display: block;
  white-space: nowrap;
}
.task-calendar-workbench .source-object small {
  display: block;
  font-size: 11px;
  color: var(--c-sys-color-content-tertiary);
}
.task-calendar-workbench .quick-actions {
  display: none;
  position: absolute;
  right: 0;
  bottom: 100%;
  z-index: 5;
  background: var(--c-sys-color-surface-default);
  box-shadow: 0 2px 8px #0002;
}
.task-calendar-workbench .source-object:hover .quick-actions,
.task-calendar-workbench .source-object:focus-within .quick-actions,
.task-calendar-workbench .source-scroll .c-tree-node:focus-within .quick-actions {
  display: flex;
}
.task-calendar-workbench .source-scroll .c-tree-node:has([data-owner='me']) {
  --c-checkbox-control-color-checked: #466caa;
}
.task-calendar-workbench .source-scroll .c-tree-node:has([data-owner='li']) {
  --c-checkbox-control-color-checked: #ad813c;
}
.task-calendar-workbench .source-scroll .c-tree-node:has([data-owner='zhang']) {
  --c-checkbox-control-color-checked: #4b8d70;
}
.task-calendar-workbench .source-scroll .c-tree-node:has([data-owner='station-a']) {
  --c-checkbox-control-color-checked: #8670ac;
}
.task-calendar-workbench .source-scroll .c-tree-node:has([data-owner='station-b']) {
  --c-checkbox-control-color-checked: #a1657e;
}
.task-calendar-workbench .source-scroll .c-tree-node:has([data-owner='station-c']) {
  --c-checkbox-control-color-checked: #458c98;
}

        .task-calendar-workbench .quick-actions { border: 1px solid var(--c-sys-color-border-default); border-radius: 6px; padding: 4px; }
        .task-calendar-workbench .panel-title { font-size: 13px; font-weight: 600; color: var(--c-sys-color-content-primary); }
.task-calendar-workbench .pending-task {
  color: var(--c-sys-color-content-secondary);
  display: flex;
  flex-direction: column;
  white-space: normal;
  font-size: 12px;
  line-height: 1.5;
  padding: 8px 0;
  cursor: grab;
}
.task-calendar-workbench .pending-task.overdue {
  color: #b8434b;
}
.task-calendar-workbench .pending-task.urgent {
  color: #a7782d;
}
.task-calendar-workbench .task-card {
  color: var(--c-scheduler-event-color);
  width: 100%;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  text-align: left;
}
.task-calendar-workbench .task-card > * {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: clip;
  flex-shrink: 0;
  line-height: 16px;
}
.task-calendar-workbench .task-card.closed::after {
  content: '';
  position: absolute;
  inset: 0;
  background: #ffffff66;
  pointer-events: none;
}
.task-calendar-workbench .c-scheduler__event {
  border: 1px solid var(--c-scheduler-event-color);
  border-left-width: 4px;
  color: var(--c-scheduler-event-color);
  margin-bottom: 0;
}
.task-calendar-workbench .c-scheduler__event--static {
  border-left-width: 1px;
}
.task-calendar-workbench .c-scheduler__positioned-event {
  padding-top: 0;
  padding-bottom: 0;
}
.task-calendar-workbench .c-scheduler__event:has([data-edge='first']) {
  border-bottom: 0;
  border-bottom-left-radius: 0;
  border-bottom-right-radius: 0;
}
.task-calendar-workbench .c-scheduler__event:has([data-edge='middle']) {
  border-block: 0;
  border-radius: 0;
}
.task-calendar-workbench .c-scheduler__event:has([data-edge='last']) {
  border-top: 0;
  border-top-left-radius: 0;
  border-top-right-radius: 0;
}
.task-calendar-workbench .c-scheduler__event:has(.linked) {
  box-shadow: inset 0 0 0 2px currentColor;
}
.task-calendar-workbench .c-scheduler__event:has(.rest) {
  border-style: dashed;
}
.task-calendar-workbench .c-scheduler__event-button {
  height: 100%;
  align-items: flex-start;
  padding-block: 0;
}
.task-calendar-workbench .deadline-mask {
  position: absolute;
  inset: 0;
  background: #66708526;
  pointer-events: none;
}
        .task-calendar-workbench .panel-scroll { scrollbar-width: thin; scrollbar-color: var(--c-sys-color-border-default) transparent; }
        .task-calendar-workbench .source-scroll .c-tree-node-title-text,
        .task-calendar-workbench .pending-panel .c-tree-node-title-text { color: var(--c-sys-color-content-secondary); }
        .task-calendar-workbench .pending-task { border-bottom: 1px solid var(--c-sys-color-border-default); }
        .task-calendar-workbench .pending-task > small { color: var(--c-sys-color-content-tertiary); }
        .task-calendar-workbench .pending-task:active { cursor: grabbing; }
        .task-calendar-workbench .task-card > :first-child { font-weight: 600; }
        .task-calendar-workbench .task-card > :not(:first-child) { opacity: 0.85; }
        .workbench-detail-tasks { display: flex; flex-direction: column; gap: 12px; width: 100%; }
        .workbench-detail-task { padding: 8px 0; border-bottom: 1px solid var(--c-sys-color-border-default); }
        .workbench-punch-list { max-height: 240px; overflow: auto; min-width: 220px; }
        .workbench-punch-list > div { padding: 8px; border-radius: 4px; }
        .workbench-punch-list [data-nearest="true"] { background: var(--c-color-primary-light-1); outline: 1px solid var(--c-primary-6); }
      `}</style>
      <div ref={host} className="workbench-shell" style={{ display: "flex", minWidth: 0 }}
        onPointerDownCapture={event => {
          const order = targetOrder(event.target);
          if (order && canMerge(order)) setDeadline(orderTasks(order, data).map(item => item.deadline).sort()[0] ?? "");
        }}
        onDragOverCapture={event => {
          const target = targetOrder(event.target);
          if (target && dragging.current.length && canMerge(target)) event.preventDefault();
        }}
        onDragEnd={endDrag} onDropCapture={dropOnOrder}>
        {navigationOpen && <nav aria-label="App navigation" style={{ flex: "0 0 88px", display: "flex", flexDirection: "column", border: "1px solid var(--c-sys-color-border-default)" }}>
          <CButton variant="text">Task calendar</CButton>
          <CButton variant="text" onClick={() => setNavigationOpen(false)}>Collapse navigation</CButton>
        </nav>}
        <CScheduler className="task-calendar-workbench" disabled={pending} value={events} date={date} onDateChange={setDate} mode="week" modes={["week"]}
          resources={resources} eventLayout={workbenchLayout} editable={false} readOnly={viewer} startHour={0} endHour={24} step={60} snapDuration={1} showNowIndicator initialScrollMinute={420}
          previewEvent={preview} onEditorRequest={openRequest} beforeChange={prepareMove}
          onChange={finishMove}
          onChangeError={cause => { staged.current = undefined; dragging.current = []; fail(cause); }}
          renderResourceHeader={({ date }) => <>{date.toLocaleDateString("en-US", { weekday: "short" })} {date.getDate()}</>}
          renderColumnBackground={({ date }) => deadline && schedulerDateKey(date) > deadline ? <div className="deadline-mask" aria-label="later than the task deadline" /> : null}
          renderToolbar={({ date: activeDate, navigate, create }) => <>
            <CSpace wrap>
              <CButton aria-expanded={navigationOpen} onClick={() => setNavigationOpen(value => !value)}>Navigation</CButton>
              <CButton aria-label="Previous week" disabled={pending} onClick={() => navigate(-1)}>‹</CButton>
              <CPopover trigger="click" placement="bottom-start" open={pickerOpen} onOpenChange={setPickerOpen}
                content={<CDatePicker value={activeDate} valueFormat="Date" onValueChange={value => {
                  if (value instanceof Date && Number.isFinite(+value)) setDate(value);
                  setPickerOpen(false);
                }} />}>
                <CButton disabled={pending}>{weekLabel(activeDate)}</CButton>
              </CPopover>
              <CButton aria-label="Next week" disabled={pending} onClick={() => navigate(1)}>›</CButton>
              <CButton disabled={pending} onClick={() => {
                const now = new Date();
                setDate(now);
                requestAnimationFrame(() => {
                  const main = host.current?.querySelector<HTMLElement>(".c-scheduler__main");
                  const cell = main?.querySelector<HTMLElement>(".c-scheduler__time-cell");
                  const heading = Array.from(main?.querySelectorAll<HTMLElement>("[data-scheduler-heading-date]") ?? [])
                    .find(element => schedulerDateKey(element.dataset.schedulerHeadingDate!) === schedulerDateKey(now));
                  if (main && cell) {
                    main.scrollTop = (cell.getBoundingClientRect().height || 36) * 7;
                    if (heading) main.scrollLeft = Math.max(0, heading.offsetLeft - 64);
                  }
                });
              }}>Today</CButton>
            </CSpace>
            <CButton status="primary" disabled={pending || viewer} onClick={create}>Add attendance record</CButton>
          </>}
          renderSidebar={({ startDrag, cancelDrag, disabled }) => (
            <div className="workbench-panels">
              <section className="source-panel" aria-label="Select people and devices">
                <strong className="panel-title">People and devices</strong>
                <CInput value={query} placeholder="Search people, accounts or devices" clearable disabled={pending} onValueChange={value => {
                  setQuery(value ?? "");
                  setExpandedSources(current => current.includes("search") ? current : [...current, "search"]);
                }} />
                <div className="panel-scroll source-scroll">
                  <CTree data={sourceTree} checkedValues={checkedSources} expandedValues={expandedSources}
                    checkable onlyCheckLeaf blockNode selectable={false} onExpand={setExpandedSources}
                    onCheck={(_, { node, checked }) => {
                      if (!node || pending) return;
                      const ids = node.resourceId ? [String(node.resourceId)] : (node.children ?? []).map(child => String(child.resourceId));
                      changeOwners(ids, !!checked);
                    }}
                    renderLabel={node => {
                      const resource = resources.find(item => item.id === node.resourceId);
                      if (!resource) return <span>{node.label}</span>;
                      return <span className="source-object" data-owner={resource.id}>
                        {resource.label}{resource.account && <small>{resource.account}</small>}
                        {resource.managers && <span className="quick-actions">{resource.managers.map(id =>
                          <CButton key={id} size="xs" disabled={pending} aria-pressed={owners.includes(id)} onClick={event => {
                            event.stopPropagation();
                            changeOwners([id], !owners.includes(id), true);
                          }}>{label(id)} {owners.includes(id) ? "−" : "+"}</CButton>
                        )}</span>}
                      </span>;
                    }} />
                </div>
              </section>
              <section className="pending-panel" aria-label="Unassigned tasks">
                <strong>Unassigned tasks <CTag>{pendingTasks.length}</CTag></strong>
                <div className="panel-scroll">
                  <CTree data={pendingTree} checkable onlyCheckLeaf blockNode selectable={false} expandedValues={expandedTasks}
                    checkedValues={checkedTasks} onExpand={setExpandedTasks} onCheck={(_, { node, checked }) => {
                      if (!node) return;
                      const ids = node.taskId ? [String(node.taskId)] : (node.children ?? []).map(child => String(child.taskId));
                      const next = checked ? [...new Set([...selected, ...ids])] : selected.filter(id => !ids.includes(id));
                      if (new Set(listed(next).map(task => task.deviceId)).size > 1) {
                        setNoticeError(true); setNotice("Select tasks for the same device."); return;
                      }
                      setSelected(next);
                    }} renderLabel={node => {
                      const task = tasks.find(item => item.id === node.taskId);
                      if (!task) return <span>{node.label}</span>;
                      const days = remainingDays(task, today);
                      return <div className={`pending-task ${days < 0 ? "overdue" : days <= 3 ? "urgent" : ""}`}
                        draggable={!disabled} onDragStart={event => {
                          const ids = selected.includes(task.id) ? [...selected] : [task.id];
                          dragging.current = ids;
                          setDeadline(listed(ids).map(item => item.deadline).sort()[0] ?? "");
                          startDrag({ title: listed(ids).map(item => item.title).join(", "), duration: minutes(ids), metadata: { taskIds: ids } }, event);
                        }} onDragEnd={() => { endDrag(); cancelDrag(); }}>
                        <strong>{task.title}</strong><span>{label(task.deviceId)}</span>
                        <span>{days < 0 ? `Overdue ${-days} days` : days === 0 ? "Due today" : `Remaining ${days} days`}</span>
                        <span>{task.skill} / {task.people} people / {task.minutes} minutes</span><small>{task.source}</small>
                      </div>;
                    }} />
                  {!pendingTree.length && <CEmpty description="No unassigned tasks" />}
                </div>
              </section>
            </div>
          )}
          renderEvent={event => {
            const meta = event.metadata;
            const id = String(meta?.orderId ?? "");
            const rest = meta?.kind === "rest";
            return <div className={["task-card", rest && "rest", meta?.closed && "closed", (draft?.id ?? hoverOrder) === id && "linked"].filter(Boolean).join(" ")}
              data-order-id={id} data-edge={String(meta?.edge ?? "")} onMouseEnter={() => setHoverOrder(id)} onMouseLeave={() => setHoverOrder("")}>
              <strong>{event.title}</strong>{!rest && <span>{String(meta?.counterpart ?? "")}</span>}
              {!event.allDay && <span>{eventTime(event.start)}–{eventTime(event.end)}</span>}
            </div>;
          }} />
      </div>
      {notice && <CAlert status={noticeError ? "danger" : "warning"} role="status" style={{ marginTop: 12 }}>{notice}</CAlert>}
      <CSpace wrap style={{ marginTop: 12, padding: "12px 16px", background: "var(--c-sys-color-surface-muted)", borderRadius: 8 }}>
        <span>Integration demo</span>
        <CSelect style={{ width: 170 }} value={viewer ? "viewer" : "dispatcher"} disabled={pending}
          options={[{ value: "dispatcher", label: "Dispatcher (editable)" }, { value: "viewer", label: "Viewer (read only)" }]}
          onValueChange={value => setViewer(value === "viewer")} />
        <CCheckbox checked={reject} disabled={pending} onValueChange={value => setReject(value === true)}>Simulate save failure</CCheckbox>
        <CCheckbox checked={conflict} disabled={pending} onValueChange={value => setConflict(value === true)}>Simulate version conflict</CCheckbox>
        <CButton disabled={pending} onClick={() => {
          const fresh = api.load();
          setData(fresh);
          setNoticeError(false);
          const latest = fresh.orders;
          if (draft?.version) setDraft(latest.find(order => order.id === draft.id) ?? draft);
          setError("");
          setNotice("Reloaded");
        }}>Reload</CButton>
        <CPopover trigger="click" title="Last submitted record DTO" placement="top"
          content={<pre style={{ maxWidth: 480, maxHeight: 300, overflow: "auto" }}>{lastPayload || "Not submitted"}</pre>}>
          <CButton>Submit data</CButton>
        </CPopover>
      </CSpace>
      <CDialog open={!!draft} onOpenChange={open => { if (!open) closeEditor(); }}
        title={draft?.kind === "rest" ? "Break schedule" : draft?.version ? "Attendance details" : "Create attendance record"}
        footer={false} closable={!pending} escToClose={!pending} overlayClosable={!pending}>
        {draft && <>{error && <CAlert status="danger">{error}</CAlert>}
          {draft.kind === "rest" ? <>
            <p style={{ lineHeight: 1.6 }}>{label(draft.personId)}</p><p style={{ lineHeight: 1.6 }}>{formatTime(draft.start)} – {formatTime(draft.end)}</p><CButton onClick={closeEditor}>Close</CButton>
          </> : <CForm layout="vertical" onSubmit={() => void saveDraft(closing ? "close" : "save")}>
            <CSpace><CTag>{statuses[draft.status]}</CTag><span>{draft.id}</span></CSpace>
            <CFormItem label="Assignee"><CSelect value={draft.personId} options={people.map(item => ({ value: item.id, label: item.label }))}
              disabled={draftLocked} onValueChange={value => { if (typeof value === "string") setDraft({ ...draft, personId: value }); }} /></CFormItem>
            <CFormItem label="Start"><CDate value={new Date(draft.start)} valueFormat="Date" showTime={!draft.allDay} disabled={draftLocked}
              onValueChange={value => { if (value instanceof Date && Number.isFinite(+value)) setDraft({ ...draft, start: value.toISOString() }); }} /></CFormItem>
            {draft.allDay ? <CFormItem label="End date (exclusive)"><CDate value={new Date(draft.end)} valueFormat="Date" disabled={draftLocked}
              onValueChange={value => { if (value instanceof Date && Number.isFinite(+value)) setDraft({ ...draft, end: value.toISOString() }); }} /></CFormItem>
              : <p style={{ lineHeight: 1.6 }}>Plan end: {formatTime(orderEnd(draft.start, draftTasks))}</p>}
            <CFormItem label="Task"><div className="workbench-detail-tasks">
              {draftTasks.map((task, index) => <div className="workbench-detail-task" key={task.id} data-task-id={task.id}>
                <WorkbenchPunches data={data} task={task} start={orderEnd(draft.start, draftTasks.slice(0, index))} />
                <div><CTag>{task.source}</CTag> · {label(task.deviceId)}</div>
                <CButton variant="text" onClick={() => setTicket(task)}>Ticket details</CButton>
                {!readOnly && <CButton variant="text" disabled={pending} onClick={() => setDraft({ ...draft, taskIds: draft.taskIds.filter(id => id !== task.id) })}>Remove task</CButton>}
              </div>)}
              {!readOnly && <><CSelect value={lastAddedTask} showExtraOptions={false}
                fallbackOption={value => {
                  const task = tasks.find(item => item.id === value);
                  return { value, label: task ? task.title + " · " + label(task.deviceId) : String(value) };
                }} options={availableTasks.map(task => ({ value: task.id, label: task.title + " · " + label(task.deviceId) }))}
                placeholder="Select pending tasks for the same device." disabled={pending} onValueChange={id => { if (typeof id === "string") {
                  setLastAddedTask(id);
                  setDraft({ ...draft, taskIds: [...new Set([...draft.taskIds, id])] });
                } }} />
                <CButton disabled={pending || !selected.length} onClick={() => {
                  const taskIds = [...new Set([...draft.taskIds, ...selected])];
                  if (new Set(listed(taskIds).map(item => item.deviceId)).size > 1) { setError("An attendance record can contain tasks for only one device."); return; }
                  setDraft({ ...draft, taskIds });
                }}>Add checked tasks ({selected.length})</CButton></>}
            </div></CFormItem>
            {draft.status === "closed" && actual?.map(item => <p key={item.id} style={{ lineHeight: 1.6 }}>Actual: {formatTime(item.start)} – {formatTime(item.end)}</p>)}
            {closing && !readOnly && <><CDivider /><CFormItem label="Link check-in"><div className="workbench-detail-tasks">
              {eligiblePunches.map(item => <CCheckbox key={item.id} checked={draft.punchIds.includes(item.id)} disabled={pending}
                onValueChange={value => setDraft({ ...draft, punchIds: toggle(draft.punchIds, item.id, value === true) })}>{formatTime(item.start)} – {eventTime(item.end)}</CCheckbox>)}
              {!eligiblePunches.length && <CEmpty description="No matching check-in. Add one manually." />}
            </div></CFormItem>
            <CCheckbox checked={manualPunchEnabled} disabled={pending} onValueChange={on => setManualPunchEnabled(on === true)}>Add a check-in manually</CCheckbox>
            {manualPunchEnabled && <><CFormItem label="Sign in"><CDate value={punch.start ? new Date(punch.start) : undefined} valueFormat="Date" showTime disabled={pending}
              onValueChange={value => setPunch({ ...punch, start: value instanceof Date ? value.toISOString() : "" })} /></CFormItem>
              <CFormItem label="Sign out"><CDate value={punch.end ? new Date(punch.end) : undefined} valueFormat="Date" showTime disabled={pending}
                onValueChange={value => setPunch({ ...punch, end: value instanceof Date ? value.toISOString() : "" })} /></CFormItem></>}</>}
            <CSpace wrap>
              {!readOnly && <CButton htmlType="submit" status="primary" loading={pending}>{closing ? "Confirm closure" : "Save"}</CButton>}
              {!readOnly && !!draft.version && !closing && <CButton disabled={pending || !draft.taskIds.length} onClick={() => setClosing(true)}>Link check-in and close ticket</CButton>}
              {!readOnly && !!draft.version && <CButton status="danger" disabled={pending} onClick={() => void saveDraft("remove")}>Delete attendance record</CButton>}
              <CButton disabled={pending} onClick={closeEditor}>{readOnly ? "Close" : "Cancel"}</CButton>
            </CSpace>
          </CForm>}
        </>}
      </CDialog>
      <CDialog open={!!ticket} title="Ticket details" footer={false} onOpenChange={open => { if (!open) setTicket(undefined); }}>
        {ticket && <><h3 style={{ fontSize: "1.35rem", lineHeight: 1.25, marginBlock: "1em" }}>{ticket.id} · {ticket.title}</h3><p style={{ lineHeight: 1.6 }}>{label(ticket.deviceId)}</p>
          <p style={{ lineHeight: 1.6 }}>{ticket.skill} / {ticket.people} people / {ticket.minutes} minutes</p><p style={{ lineHeight: 1.6 }}>Source: {ticket.source}; Due: {ticket.deadline}</p></>}
      </CDialog>
    </CConfigProvider>
  );
}
