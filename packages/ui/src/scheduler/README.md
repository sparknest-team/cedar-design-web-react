# Scheduler 日程

虚拟资源时间线在可见区域上方插入行时，会保留当前首个可见资源的位置，列表位于顶部时也适用。[虚拟时间线示例](./__demos__/VirtualScheduleDemo.zh-CN.tsx)。

Scheduler 跟随最近的原生 `dir` 或 `ConfigProvider` 的阅读方向。切换方向会保留时间线从阅读起点算起的滚动距离，并取消进行中的拖动或调整。[时间线方向示例](./__demos__/ScheduleDirection.zh-CN.tsx)。

开启 `dragToCreate` 后，可在日、周和资源日视图中拖动空白时段选择范围。使用触屏时，长按后拖动可选择时段，快速滑动可滚动网格，第二根手指触屏会取消选择。[选择时段示例](./__demos__/SelectRange.zh-CN.tsx)。

通过 `@cedar-design/ui-react/scheduler` 可导入 `schedulerProps`。使用 `Scheduler.setPropsDefaults({ resourceLabel: "会议室" })` 设置资源筛选器和编辑器的默认标签，单个实例可通过 `resourceLabel` 覆盖。时间网格首次出现时会滚动到 `initialScrollMinute` 指定的位置（从午夜起计的分钟数），之后保留用户的滚动位置。

从 `@cedar-design/ui-react/scheduler` 导入 Scheduler，从 `@cedar-design/ui-react/scheduler/style` 导入样式。日程的结束时间不包含在占用范围内。全天日程使用本地日期字符串，定时日程可以使用含时区的 ISO 字符串。

`date` 和 `mode` 控制当前日期和视图；使用 `onDateChange` 和 `onModeChange` 接受导航。非受控使用 `defaultDate` 和 `defaultMode`。组件会在首次挂载和可见范围变化时调用 `onRangeChange`。周、月和议程视图通过 `hiddenDays` 隐藏指定星期，查询范围保持连续。

`resources` 为资源列表，事件通过 `resourceIds` 关联资源。`resource-timeline` 支持日和小时刻度，`resource-day` 按资源显示当天的时间列。

传入 `value` 时，通过 `onValueChange` 接受编辑结果。使用 `defaultValue` 时组件保存修改。内置编辑器支持更改起止时间、全天日程、里程碑和资源分配，也可以取消排期、复制或删除日程。使用 `editable={false}` 与 `onEditorRequest` 接入业务编辑器。`readOnly` 下仍可查看已有日程。

使用 `renderToolbarExtra` 在新建按钮前添加内容。使用 `renderToolbar` 替换整个工具栏，回调提供当前日期、视图、按视图翻页的 `navigate(direction)` 和新建日程的 `create()`。

## 班次日历

```tsx
import { useState } from "react";

const shifts = [{ id: "inspect", title: "上午巡检", start: "2026-06-09T08:00", end: "2026-06-09T09:00", resourceIds: ["dock"] }];
const resources = [{ id: "dock", label: "收货区" }];

export default function ShiftCalendar() {
  const [selected, setSelected] = useState("");
  return <>
    <CScheduler defaultDate="2026-06-09" defaultMode="agenda" value={shifts} resources={resources}
      renderToolbarExtra={({ date }) => <time>{date.toLocaleDateString("zh-CN")}</time>}
      readOnly onEventClick={event => setSelected(event.title)} />
    <output>{selected}</output>
  </>;
}
```

使用 `beforeChange` 检查单次修改。返回 `false` 会保留草稿以便重试，抛出的异常通过 `onChangeError` 返回。等待异步结果时编辑器会锁定；期间数据或读写权限变化会使本次保存失效。

资源的 `capacity` 指定同一时段可用的占用量。`allowOverlap={false}` 检查资源上的重叠日程。`workingHours`、`dateWorkingHours` 和 `disabledRanges` 设置可用时段。默认情况下违反规则会阻止保存，可用 `rulePolicy` 分别允许或警告容量、时间冲突和不可用时段。警告会在成功保存后通过 `onRuleWarning` 通知。无效的时段配置和不满足的日程依赖始终阻止保存。

## 编辑排班

打开“码头交班”可调整起止时间和资源占用量。复制操作将建立新草稿，保存后才加入日历。

切换到月视图，可将“码头交班”拖到其他日期。开始时刻和持续时长保持不变；拖动中按 Escape 可取消。

周视图和资源日视图支持拖动日程两端调整时间。将定时日程拖入全天区会变成一天的全天日程；拖回时间格后，时长为一个吸附间隔。资源日视图允许在同维度的资源列之间移动，其他参与者保持原分配。

```tsx
import { useState } from "react";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";

const resources = [{ id: "dock", label: "收货区", capacity: 1 }];

export default function ShiftEditor() {
  const [events, setEvents] = useState<SchedulerEvent[]>([{
    id: "inspection", title: "码头交班", start: "2026-06-09T08:00", end: "2026-06-09T09:00",
    resourceIds: ["dock"], resourceDetails: { dock: { units: 1, role: "值班人员" } },
  }]);
  const [notice, setNotice] = useState("");
  return <>
    <CScheduler defaultDate="2026-06-09" defaultMode="agenda" value={events}
    resources={resources} rulePolicy={{ capacity: "warn" }} showAssignmentDetails onValueChange={setEvents}
      beforeChange={({ event, type }) => {
        if (type !== "remove" && !event.resourceIds?.length) {
          setNotice("请先选择负责资源，再保存日程。");
          return false;
        }
        setNotice("");
      }} />
    <output>{notice}</output>
  </>;
}
```

通过 `SchedulerInstance` 的 `transaction(changes)` 方法可从外部提交一组新建、更新或删除操作。该方法返回 `Promise<boolean>`；通过校验后返回 `true`，受控模式下仍需由父组件接受并传回更新值。被拒绝、正在保存或只读时返回 `false`。

`change(change)` 通过同一套校验和保存钩子提交单条变更。`duplicateEvent(id)` 根据已保存的日程创建拥有独立 ID 的草稿，打开草稿或触发 `onEditorRequest` 时返回 `true`，草稿由用户另行保存。用 `goToDate(date)` 定位日期。日期受控时，由父组件通过 `onDateChange` 接受变更。

开启 `history` 后，工具栏和实例都可撤销、重做。每次批量操作占一条记录，默认保留 20 条，可用 `historyLimit` 调整。受控模式在父组件传回已提交的值后才更新历史。外部替换日程列表会清空不再适用的记录。撤销与重做也会经过事务守卫。

## 批量调整日程

勾选「多选」，选中两条日程后点击「后移一天」。批量移动、添加资源和删除会一次提交全部修改。使用 `beforeTransaction` 校验整批修改；它优先于 `beforeChange`。若仅提供单次提交守卫，涉及多条日程的批量操作将被拒绝。

```tsx
import { useRef, useState } from "react";
import type { SchedulerInstance } from "@cedar-design/ui-react/scheduler";

const shifts = [
  { id: "inspect", title: "叉车巡检", start: "2026-06-09T08:00", end: "2026-06-09T09:00" },
  { id: "handover", title: "交接记录", start: "2026-06-09T09:00", end: "2026-06-09T10:00" },
];

export default function BatchSchedule() {
  const scheduler = useRef<SchedulerInstance>(null);
  const [added, setAdded] = useState(false);
  const [selected, setSelected] = useState<string[]>([]);
  const [updated, setUpdated] = useState(0);
  return <>
    <button type="button" disabled={added} onClick={async () => {
      await scheduler.current?.transaction(shifts.map(event => ({
        type: "create", event: { ...event, id: event.id + "-backup", title: event.title + "（备班）" },
      })));
    }}>添加两条备班</button>
    <CScheduler ref={scheduler} defaultDate="2026-06-09" defaultMode="agenda" defaultValue={shifts} selectable history historyLimit={10}
      selectedKeys={selected} onSelectedKeysChange={setSelected}
      onTransaction={(events, transaction) => {
        setAdded(events.some(event => event.id === "inspect-backup"));
        setUpdated(transaction.changes.length);
      }} />
    <output>已更新日程数 {updated}</output>
  </>;
}
```

## 按资源维度排班

使用侧栏按场地或班组筛选。同一维度中选中任意一项即可匹配，不同维度的条件需同时满足。打开日程后可单独更换场地；班组和未解析的资源 ID 会保留。资源日程与时间线可通过 `resourceDimension` 控制展示维度。

时间线按场地和班组生成组合行。点击场地名称可折叠该组。在组合行新建日程时，两个资源 ID 都会写入日程。

取消交叉分组后，`resourceGroupBy` 按资源类型分组。空键显示为“未分配”。使用 `expandedKeys` 和 `onExpandedKeysChange` 可控制展开状态。

`showResourceLoad` 显示各资源在当前时间范围内的峰值占用。场地容量为 2，同时占用 1 个单位时进度条为 50%。筛选日程后仍按全部已排日程计算。

拖动日程到另一行可调整日期和资源，并保留其他参与者。切到小时刻度，可拖动日程两端调整开始或结束时间。拖动时把指针停在滚动区域边缘，可以继续移向更远的时间或资源。按 Escape 可取消本次拖动。

触屏上可直接轻扫以滚动时间线。长按日程 350 毫秒后再滑动可移动日程，轻点则打开编辑器。

勾选「预览办公室排班」可用 `previewEvent` 显示未保存的日程。预览不占用资源，也不会写入撤销历史；取消勾选即可移除。

将侧栏的核查模板拖到目标资源行，会打开一份 45 分钟的草稿；保存后可再次拖入同一模板创建另一条日程。使用外部编辑器时，`onEditorRequest` 的 `source` 为 `"drop"`。

```tsx
import { useState } from "react";

const dimensions = [{ id: "room", label: "场地" }, { id: "team", label: "班组" }];
const resources = [
  { id: "dock", label: "码头", dimensionId: "room", capacity: 2 },
  { id: "office", label: "办公室", dimensionId: "room" },
  { id: "east", label: "东区组", dimensionId: "team" },
];
const shifts = [{
  id: "intake", title: "入库登记", start: "2026-06-09T09:00", end: "2026-06-09T10:00",
  resourceIds: ["dock", "east", "legacy-42"],
}];

const proposal = {
  id: "proposal", title: "排班预案", start: "2026-06-09T11:00", end: "2026-06-09T12:00",
  resourceIds: ["office", "east"],
};

export default function ResourceSchedule() {
  const [crossGroup, setCrossGroup] = useState(true);
  const [showProposal, setShowProposal] = useState(false);
  return <>
    <label><input type="checkbox" checked={crossGroup} onChange={event => setCrossGroup(event.target.checked)} /> 按场地和班组交叉分组</label>
    <label><input type="checkbox" checked={showProposal} onChange={event => setShowProposal(event.target.checked)} /> 预览办公室排班</label>
    <CScheduler previewEvent={showProposal ? proposal : undefined} defaultDate="2026-06-09" defaultMode="resource-timeline" defaultValue={shifts}
      renderSidebarExtra={({ startDrag, cancelDrag, disabled }) => <button type="button" draggable={!disabled}
        disabled={disabled} onDragEnd={cancelDrag} onDragStart={event => startDrag({
          title: "现场核查", duration: 45, description: "检查收货记录",
        }, event)}>拖入核查模板</button>}
      resources={resources} showResourceLoad resourceDimensions={dimensions} resourceGroupDimensions={crossGroup ? ["room", "team"] : []}
      resourceGroupBy={resource => dimensions.find(dimension => dimension.id === resource.dimensionId)?.label ?? ""} />
  </>;
}
```

## 远程资源目录

打开侧栏的资源选择框可按名称搜索或加载下一页。日程中的西仓通过 ID 单独加载，即使未翻到对应页也会显示名称。

```tsx
import type { SchedulerRequestResources, SchedulerResolveResources } from "@cedar-design/ui-react/scheduler";

const directory = [
  { id: "north", label: "北仓" },
  { id: "south", label: "南仓" },
  { id: "west", label: "西仓" },
];
const shifts = [{ id: "delivery", title: "入库排班", start: "2026-06-09T09:00", end: "2026-06-09T10:00", resourceIds: ["west"] }];

const resolveResources: SchedulerResolveResources = async (ids, { signal }) => {
  signal.throwIfAborted();
  return directory.filter(resource => ids.includes(resource.id));
};
const requestResources: SchedulerRequestResources = async ({ query, cursor, signal }) => {
  signal.throwIfAborted();
  const matches = directory.filter(resource => resource.label.toLowerCase().includes(query.toLowerCase()));
  const start = Number(cursor ?? 0);
  const end = start + 1;
  return { items: matches.slice(start, end), nextCursor: end < matches.length ? String(end) : undefined };
};

export default function DepotSchedule() {
  return <CScheduler defaultDate="2026-06-09" defaultMode="agenda" defaultValue={shifts}
    resolveResources={resolveResources} requestResources={requestResources} />;
}
```

## 大量资源的时间线

使用 `virtualListProps` 设置滚动区域高度、预估行高和两端预渲染的行数。滚动到会议室 250 可查看设备检查。

使用工具栏的加减按钮可在 50% 至 400% 之间缩放。放大时会保留视口中央的时间，切换文字方向会保留距时间轴起点的滚动距离。可用 `zoom` 与 `onZoomChange` 控制缩放，或用 `defaultZoom` 设置初始值。设置 `showDateHeader={false}` 隐藏日期分组表头。

让会议室 250 和 251 的日程同时进入视口，即可看到从设备检查结束到场地交接开始的依赖箭头。切换文字方向后，箭头仍连接相同的时间端点。

```tsx
import { useState } from "react";

const resources = Array.from({ length: 500 }, (_, index) => ({
  id: String(index + 1), label: `会议室 ${index + 1}`,
}));
const shifts = [{ id: "audit", title: "设备检查", start: "2026-06-09T09:00", end: "2026-06-09T10:30", resourceIds: ["250"] },
  { id: "handover", title: "场地交接", start: "2026-06-09T11:00", end: "2026-06-09T12:00", resourceIds: ["251"] }];
const dependencies = [{ id: "handover-after-audit", fromId: "audit", toId: "handover" }];

export default function RoomTimeline() {
  const [rtl, setRtl] = useState(false);
  return <>
    <label><input type="checkbox" checked={rtl} onChange={event => setRtl(event.target.checked)} /> 从右向左排列</label>
    <CScheduler dir={rtl ? "rtl" : "ltr"} defaultDate="2026-06-09" defaultMode="resource-timeline" defaultScale="hour"
    resources={resources} dependencies={dependencies} defaultValue={shifts} virtualListProps={{ height: 240, estimatedSize: 64, buffer: 3 }} showSidebar={false} />
  </>;
}
```

## 自定义班次编辑器

点击班次可以改名。编辑器收到独立草稿，保存期间锁定输入。校验或保存失败时可显示本地化错误并重试。

`renderEditor` · `SchedulerEditorSlotProps` · `save(event?)` · `remove()` · `duplicate()` · `close()`

```tsx
import { useState } from "react";
import type { SchedulerEditorSlotProps } from "@cedar-design/ui-react/scheduler";

function ShiftForm({ event, errorMessage, pending, readonly, save, close }: SchedulerEditorSlotProps) {
  const [title, setTitle] = useState(event.title);
  return <form onSubmit={e => { e.preventDefault(); save({ ...event, title }); }}>
    <label>班次名称<input value={title} disabled={pending || readonly} onChange={e => setTitle(e.target.value)} /></label>
    {errorMessage && <p role="alert">{errorMessage}</p>}
    <button type="submit" disabled={pending || readonly}>保存名称</button>
    <button type="button" disabled={pending} onClick={close}>放弃修改</button>
  </form>;
}

export default function CustomShiftEditor() {
  return <CScheduler defaultDate="2026-06-09" defaultMode="agenda"
    defaultValue={[{ id: "night", title: "夜班巡检", start: "2026-06-09T20:00", end: "2026-06-09T21:00" }]}
    renderEditor={controls => <ShiftForm key={controls.event.id} {...controls} />} />;
}
```

自定义编辑器参数可用 `SchedulerEditorSlotProps` 声明，事件回调可用 `SchedulerEmits` 声明。`SchedulerEditorAction` 区分创建和编辑。操作方法只作用于当前打开的编辑器；关闭后即使重新打开同一日程，也应使用新编辑器提供的方法。

## 日历适配器

通过 `@cedar-design/ui-react/scheduler/adapters` 导入 RRULE 展开与 IANA 时区工具、iCalendar 导入导出、可打印 HTML 生成函数和内存日历数据源。定时重复规则使用事件的开始时间作为种子，时区单独传入。通过 `excludeDates` 传入绝对时间点可跳过单次事件。[跨夏令时切换的周重复示例](./__demos__/ZonedRecurrenceDemo.zh-CN.tsx)。
