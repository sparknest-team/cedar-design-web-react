## API

通过 `@cedar-design/ui-react/scheduler` 导入 `Scheduler`、`SchedulerProps`、`SchedulerInstance` 等组件与类型，并加载 `@cedar-design/ui-react/scheduler/style` 使用组件样式。独立子路径 `@cedar-design/ui-react/scheduler/core` 提供日程计算、业务规则和事务等相关类型及纯函数。

### Scheduler Props

外部更新正在编辑的日程时，当前草稿失效；重新打开日程会从最新记录创建草稿，上一轮编辑器的操作随即失效。异步确认期间，日程列表或日程内嵌数据发生变化也会使事务失效。校验和结果回调各自收到独立快照，包含日程元数据。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控日程列表；省略时使用非受控状态 | `readonly SchedulerEvent[]` | `undefined` |
| `defaultValue` | 非受控初始日程列表 | `readonly SchedulerEvent[]` | `[]` |
| `previewEvent` | 尚未保存的新增日程占位；仅用于视觉预览，不参与数据和校验 | `SchedulerEvent` | `undefined` |
| `date` | 受控当前定位日期（`Date \| string \| number`），使用本地日历日期 | `SchedulerDate` | `-` |
| `defaultDate` | 非受控初始定位日期 | `SchedulerDate` | `new Date()` |
| `mode` | 受控视图形态（`'day' \| 'week' \| 'month' \| 'agenda' \| 'resource-day' \| 'resource-timeline'`） | `SchedulerMode` | `-` |
| `defaultMode` | 非受控初始视图形态 | `SchedulerMode` | `'week'` |
| `modes` | 工具栏可切换的视图列表 | `readonly SchedulerMode[]` | `['day', 'week', 'month', 'agenda', 'resource-day', 'resource-timeline']` |
| `scale` | 资源时间线受控刻度；`'hour'` 聚焦定位日，`'day'` 展示一周 | `'hour' \| 'day'` | `-` |
| `defaultScale` | 资源时间线非受控初始刻度 | `'hour' \| 'day'` | `'day'` |
| `zoom` | 资源时间线受控缩放倍数，有效范围 `0.5`–`4` | `number` | `undefined` |
| `defaultZoom` | 资源时间线非受控初始缩放倍数 | `number` | `1` |
| `firstDayOfWeek` | 一周起始日（`0` 为周日，`0`–`6` 整数） | `number` | `1` |
| `hiddenDays` | 周、月和议程视图隐藏的星期（`0` 为周日，不允许隐藏全部七天） | `readonly number[]` | `[]` |
| `startHour` | 时间网格起始小时（`0`–`23`） | `number` | `8` |
| `endHour` | 时间网格结束小时（不含，`1`–`24`） | `number` | `20` |
| `step` | 基础时间间隔，单位分钟（能整除 `60` 的正整数） | `number` | `30` |
| `slotDuration` | 时间格分钟数；省略时回退 `step` | `number` | `undefined` |
| `snapDuration` | 指针拖拽吸附分钟数；省略时回退 `step` | `number` | `undefined` |
| `defaultDuration` | 新建日程默认分钟数；省略时回退 `step` | `number` | `undefined` |
| `initialScrollMinute` | 时间网格首次显示时滚动到的分钟数（`0`–`1439`）；后续不覆盖用户滚动位置 | `number` | `undefined` |
| `showNowIndicator` | 在日、周和资源日程中是否显示当前本地时间线 | `boolean` | `false` |
| `monthEventLimit` | 月视图每日直接展示的日程数；省略时按 `3` 处理，超出部分通过弹层查看 | `number` | `undefined` |
| `overlapEventLimit` | 时间网格单个重叠组直接展示数量；省略时不收敛 | `number` | `undefined` |
| `eventLayout` | 时间网格重叠布局；省略时周视图叠放，其余视图并排 | `'stack' \| 'columns' \| ((item: Readonly<SchedulerLayoutItem>) => SchedulerEventPosition)` | `undefined` |
| `showDateHeader` | 是否显示资源时间线的日期分组表头 | `boolean` | `true` |
| `showSidebar` | 是否显示侧栏（资源筛选与未排期列表） | `boolean` | `true` |
| `virtualListProps` | 配置后启用资源时间线虚拟滚动；省略时保持完整渲染 | `SchedulerVirtualListProps` | `undefined` |
| `resources` | 当前可见资源行/列及本地资源目录选项 | `readonly SchedulerResource[]` | `[]` |
| `resourceLabel` | 资源字段显示名（如设备、会议室）；默认使用语言包的“资源” | `string` | `-` |
| `requestResources` | 按需远程搜索及游标分页加载资源，查询参数包含 `AbortSignal`；不改变当前可见资源行/列 | `SchedulerRequestResources` | `-` |
| `resolveResources` | 按 ID 批量补齐已选资源信息，异步请求接收 `{ signal: AbortSignal }` | `SchedulerResolveResources` | `-` |
| `resourceDimensions` | 配置资源筛选维度列表 | `readonly SchedulerResourceDimension[]` | `[]` |
| `resourceFilters` | 受控资源维度筛选值 | `SchedulerResourceFilters` | `undefined` |
| `defaultResourceFilters` | 非受控初始资源维度筛选值 | `SchedulerResourceFilters` | `{}` |
| `resourceDimension` | 受控当前资源轴维度 ID | `string` | `undefined` |
| `defaultResourceDimension` | 非受控初始资源轴维度 ID | `string` | `''` |
| `resourceGroupBy` | 按稳定分组键组织时间线资源，空字符串表示未分组 | `(resource: SchedulerResource) => string` | `-` |
| `resourceGroupDimensions` | 资源时间线交叉复合分组维度 ID 列表（按顺序组合，至少两个不同维度） | `readonly string[]` | `[]` |
| `expandedKeys` | 资源时间线分组受控展开键列表 | `readonly string[]` | `undefined` |
| `defaultExpandedKeys` | 资源时间线分组非受控初始展开键列表；省略时默认展开所有分组 | `readonly string[]` | `undefined` |
| `showResourceLoad` | 资源时间线是否显示可见日期范围内的峰值负载 | `boolean` | `false` |
| `showAssignmentDetails` | 编辑器是否展示每个资源的占用量与角色 | `boolean` | `false` |
| `editable` | 启用内置编辑抽屉；关闭后由 `onEditorRequest` 接管新建与编辑 | `boolean` | `true` |
| `dragToCreate` | 是否允许在日、周和资源日程空白格拖选创建日程 | `boolean` | `false` |
| `readOnly` | 只读状态，允许查看和导航，禁止修改日程 | `boolean` | `false` |
| `disabled` | 禁用组件交互 | `boolean` | `false` |
| `selectable` | 是否启用日程多项选中 | `boolean` | `false` |
| `selectedKeys` | 受控已选日程 ID 列表 | `readonly string[]` | `undefined` |
| `defaultSelectedKeys` | 非受控初始已选日程 ID 列表 | `readonly string[]` | `[]` |
| `history` | 是否启用撤销与重做历史记录 | `boolean` | `false` |
| `historyLimit` | 历史记录步数上限 | `number` | `20` |
| `allowOverlap` | 是否允许同一资源在同一时段存在多个重叠日程 | `boolean` | `true` |
| `dependencies` | 日程依赖关系列表，保存时校验前后时间与循环依赖 | `readonly SchedulerDependency[]` | `[]` |
| `workingHours` | 本地周工作时间；未传不限制，空数组禁止定时日程 | `readonly SchedulerWorkingHours[]` | `undefined` |
| `dateWorkingHours` | 指定日期替换周工作时间；空 `intervals` 表示当天关闭 | `readonly SchedulerDateWorkingHours[]` | `[]` |
| `disabledRanges` | 不可用半开时间区间，可限定资源（如设备维护、会议室停用） | `readonly SchedulerDisabledRange[]` | `[]` |
| `rulePolicy` | 规则结果处理策略（针对 `capacity`、`unavailable`、`conflict`）；默认 `'block'` 阻止，`'allow'` 忽略，`'warn'` 提醒后允许 | `SchedulerRulePolicy` | `{}` |
| `beforeChange` | 单次变更提交前校验钩子；返回 `false` 取消，抛出异常触发 `onChangeError` | `SchedulerBeforeChange \| readonly SchedulerBeforeChange[]` | `undefined` |
| `beforeTransaction` | 统一事务保存钩子；设置后替代 `beforeChange`，批量操作只调用一次 | `SchedulerBeforeTransaction \| readonly SchedulerBeforeTransaction[]` | `undefined` |

### Scheduler Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderEvent` | `(event: SchedulerEvent) => ReactNode` | 自定义日程卡片渲染内容 |
| `renderEditor` | `(controls: SchedulerEditorControls) => ReactNode` | 自定义日程编辑器渲染内容 |
| `renderToolbar` | `(controls: SchedulerToolbarControls) => ReactNode` | 替换整个顶部工具栏内容 |
| `renderToolbarExtra` | `(context: Pick<SchedulerToolbarControls, 'date' \| 'mode'>) => ReactNode` | 在默认工具栏附加区渲染自定义内容 |
| `renderSidebar` | `(controls: SchedulerTemplateControls & { unscheduled: readonly SchedulerEvent[] }) => ReactNode` | 替换整个侧栏内容 |
| `renderSidebarExtra` | `(controls: SchedulerTemplateControls) => ReactNode` | 在默认侧栏附加区渲染自定义内容 |
| `renderResourceHeader` | `(context: { date: Date; resource?: SchedulerResource; resources?: readonly SchedulerResource[] }) => ReactNode` | 自定义资源表头渲染内容 |
| `renderColumnBackground` | `(context: { date: Date; resource?: SchedulerResource }) => ReactNode` | 自定义时间列背景内容 |
| `renderEmpty` | `() => ReactNode` | 自定义空状态展示内容 |

### Scheduler Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: SchedulerEvent[]) => void` | 日程结果列表变更时触发，接收独立快照 |
| `onChange` | `(value: SchedulerEvent[], context: SchedulerChangeContext) => void` | 单次日程变更完成时触发，提供结果快照与变更详情 |
| `onChangeError` | `(error: unknown, change: SchedulerChange) => void` | 单次日程变更校验失败或报错时触发 |
| `onTransaction` | `(events: SchedulerEvent[], context: SchedulerTransactionContext) => void` | 事务变更完成时触发，提供结果快照与事务详情 |
| `onTransactionError` | `(error: unknown, context: SchedulerTransactionContext) => void` | 事务变更失败或报错时触发 |
| `onRuleWarning` | `(warnings: SchedulerError[]) => void` | `rulePolicy` 配置为 `'warn'` 且命中规则时触发 |
| `onResourceError` | `(error: unknown, context: SchedulerResourceErrorContext) => void` | 按需搜索或按 ID 解析资源失败时触发 |
| `onDateChange` | `(date: Date) => void` | 定位日期变化时触发 |
| `onModeChange` | `(mode: SchedulerMode) => void` | 视图模式变化时触发 |
| `onScaleChange` | `(scale: SchedulerScale) => void` | 资源时间线刻度变化时触发 |
| `onZoomChange` | `(zoom: number) => void` | 资源时间线缩放倍数变化时触发 |
| `onRangeChange` | `(range: SchedulerRange) => void` | 当前可见时间区间变化时触发 |
| `onResourceFiltersChange` | `(filters: SchedulerResourceFilters) => void` | 资源筛选条件变化时触发 |
| `onResourceDimensionChange` | `(dimension: string) => void` | 资源轴维度变化时触发 |
| `onExpandedKeysChange` | `(keys: string[]) => void` | 资源时间线分组展开键变化时触发 |
| `onSelectedKeysChange` | `(keys: string[]) => void` | 已选日程键值列表变化时触发 |
| `onEventClick` | `(event: SchedulerEvent) => void` | 点击日程项时触发 |
| `onCellClick` | `(cell: { date: Date; resourceId?: string; resourceIds?: string[] }) => void` | 点击日期或时间网格单元格时触发 |
| `onEditorRequest` | `(request: SchedulerEditorRequest) => void` | 请求新建或编辑日程时触发 |

### Scheduler Methods

通过 `ref`（类型 `SchedulerInstance`）可访问以下命令式方法与只读状态：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `change` | `(change: SchedulerChange) => Promise<boolean>` | 提交单次日程变更，返回是否成功提交 |
| `transaction` | `(changes: readonly SchedulerChange[]) => Promise<boolean>` | 原子提交一组批量日程变更，返回是否成功提交 |
| `goToDate` | `(date: Date) => void` | 跳转到指定定位日期 |
| `duplicateEvent` | `(id: string) => boolean` | 按日程 ID 复制日程，返回是否发起成功 |
| `undo` | `() => Promise<boolean>` | 撤销上一步历史变更（需启用 `history`） |
| `redo` | `() => Promise<boolean>` | 重做下一步历史变更（需启用 `history`） |
| `canUndo` | `readonly boolean` | 当前是否存在可撤销的历史记录 |
| `canRedo` | `readonly boolean` | 当前是否存在可重做的历史记录 |

## Types

```ts
import {
  SchedulerError,
  schedulerDate,
  schedulerDay,
  addSchedulerDays,
  schedulerDateKey,
  getSchedulerRange,
  getSchedulerDays,
  navigateSchedulerDate,
  cloneSchedulerEvent,
  validateSchedulerEvent,
  isSchedulerEventInRange,
  getSchedulerConflicts,
  applySchedulerChange,
  moveSchedulerEvent,
  layoutSchedulerEvents,
  layoutSchedulerTimeline,
  createSchedulerTimeAxis,
  groupSchedulerResources,
  getSchedulerAvailabilityIssues,
  applySchedulerTransaction,
  diffSchedulerEvents,
  expandSchedulerRecurrences,
  setSchedulerRecurrenceException,
  splitSchedulerRecurrence,
  getSchedulerResourceLoad,
  getSchedulerCapacityIssues,
  getSchedulerResourceSummary,
  duplicateSchedulerEvent,
  getSchedulerNowPosition,
  filterSchedulerEventsByResources,
  setSchedulerResourceDimension,
  createSchedulerResourceRows,
  moveSchedulerResourceRow,
  getSchedulerCellDate,
  getSchedulerSelectionRange,
  getSchedulerDependencyIssues,
  isSchedulerWorkingDate,
  getSchedulerCalendarDisabledRanges,
  getSchedulerVisibleDays,
  useSchedulerDataSource,
  Scheduler,
  type SchedulerAssignmentDetails,
  type SchedulerAvailabilityIssue,
  type SchedulerAvailabilityOptions,
  type SchedulerBeforeChange,
  type SchedulerBeforeTransaction,
  type SchedulerBusinessCalendar,
  type SchedulerCalendarOverride,
  type SchedulerCapacityIssue,
  type SchedulerCell,
  type SchedulerChange,
  type SchedulerChangeContext,
  type SchedulerChangeType,
  type SchedulerConflict,
  type SchedulerDataSource,
  type SchedulerDataSourceOptions,
  type SchedulerDate,
  type SchedulerDateWorkingHours,
  type SchedulerDependency,
  type SchedulerDependencyIssue,
  type SchedulerDisabledRange,
  type SchedulerEditorAction,
  type SchedulerEditorControls,
  type SchedulerEditorRequest,
  type SchedulerEditorSlotProps,
  type SchedulerEmits,
  type SchedulerErrorCode,
  type SchedulerEvent,
  type SchedulerEventBackgroundPattern,
  type SchedulerEventLayout,
  type SchedulerEventPosition,
  type SchedulerEventQuery,
  type SchedulerEventTemplate,
  type SchedulerInstance,
  type SchedulerLayoutItem,
  type SchedulerMode,
  type SchedulerOccurrence,
  type SchedulerProps,
  type SchedulerRange,
  type SchedulerRecurrenceException,
  type SchedulerRecurrenceOptions,
  type SchedulerRecurrenceRule,
  type SchedulerRecurrenceSplitOptions,
  type SchedulerRecurrenceSplitResult,
  type SchedulerRecurringEvent,
  type SchedulerRequestEvents,
  type SchedulerRequestResources,
  type SchedulerResolveResources,
  type SchedulerResource,
  type SchedulerResourceDimension,
  type SchedulerResourceErrorContext,
  type SchedulerResourceFilters,
  type SchedulerResourceLoad,
  type SchedulerResourcePage,
  type SchedulerResourceQuery,
  type SchedulerResourceRow,
  type SchedulerResourceSummary,
  type SchedulerRulePolicy,
  type SchedulerScale,
  type SchedulerTemplateControls,
  type SchedulerToolbarControls,
  type SchedulerTransactionAction,
  type SchedulerTransactionContext,
  type SchedulerVirtualListProps,
  type SchedulerWorkingHours,
} from '@cedar-design/ui-react'
```

```ts
export type SchedulerResourceFilters = Record<string, string[]>
export type SchedulerScale = "hour" | "day"
export type SchedulerTransactionAction = "change" | "undo" | "redo"
export type SchedulerDate = Date | string | number
export type SchedulerMode = (typeof schedulerModes)[number]
export type SchedulerEventBackgroundPattern = "solid" | "diagonal-stripes" | "dots" | "crosshatch"
export type SchedulerChangeType = "create" | "update" | "remove" | "move" | "resize"
export type SchedulerErrorCode = | "dependency" | "invalid-event" | "duplicate-id" | "missing-event" | "readonly" | "transaction-hook-required" | "unavailable" | "capacity" | "conflict" | "stale" | "rejected"
export type SchedulerEventLayout = | "stack" | "columns" | ((item: Readonly<SchedulerLayoutItem>) => SchedulerEventPosition)
export type SchedulerRequestResources = (query: SchedulerResourceQuery) => SchedulerResourcePage | Promise<SchedulerResourcePage>
export type SchedulerResolveResources = (ids: string[], context: { signal: AbortSignal }) => SchedulerResource[] | Promise<SchedulerResource[]>
export type SchedulerResourceErrorContext = { type: "resolve"
export type SchedulerBeforeChange = (context: SchedulerChangeContext) => boolean | void | Promise<boolean | void>
export type SchedulerBeforeTransaction = (context: SchedulerTransactionContext) => boolean | void | Promise<boolean | void>
export type SchedulerEditorAction = SchedulerEditorRequest["action"]
export type SchedulerEditorSlotProps = SchedulerEditorControls
export type SchedulerRequestEvents = (query:SchedulerEventQuery)=>SchedulerEvent[]|Promise<SchedulerEvent[]>
```

每条日程的 `id` 必须唯一。`start` 与 `end` 同时省略表示未排期日程；否则 `end` 必须晚于 `start`（定时里程碑 `milestone` 例外，要求 `start` 与 `end` 相等）。所有时间区间均采用左闭右开 `[start, end)` 约定，首尾相邻不判定为冲突。`allDay: true` 全天事项使用 `YYYY-MM-DD` 日期字符串，`end` 为不含在内的结束日期（例如单日事项表示为 `2026-09-09` 至 `2026-09-10`）。

日程视图按运行环境的本地时区展示，定时日程建议传入 ISO 时间字符串或 `Date`；组件不承诺任意 IANA 显示时区转换。跨时区 RRULE、ICS 导入导出与版本同步能力从独立子入口 `@cedar-design/ui-react/scheduler/adapters` 提供，外部日历账号鉴权与连接由业务自行实现；资源时间线虚拟行滚动通过 `virtualListProps` 配置。指针拖拽支持移动与拉伸排期（按 `Escape` 取消），键盘与触屏用户同样可通过编辑抽屉完成排期与资源分配修改。`disabled: true` 的资源选项禁止新增分配或拖入，但允许保留或移除已有资源关联。

`beforeTransaction` 优先级高于 `beforeChange`，配置后无论是单条还是批量变更均统一执行 `beforeTransaction`；若仅配置了 `beforeChange`，批量事务会以 `'transaction-hook-required'` 错误码拒绝提交，避免部分落库。守卫支持传入函数数组并按顺序依次等待执行，返回 `false` 取消提交，返回 `void` 或 `true` 放行；异步等待结束后会重新校验最新日程数据与业务规则，过期提案不会提交。`onChangeError` 与 `onTransactionError` 的首个参数保留原始异常 `error`（`unknown`），内置编辑器则展示归一化后的 `SchedulerError`。受控模式下，`history` 仅记录父组件实际接受的受控值变更；普通通知回调返回的 `Promise` 不参与事务生命周期。

`useSchedulerDataSource` 可从根入口或 `@cedar-design/ui-react/scheduler` 导入，接收 `{ requestEvents, range, resourceIds, enabled, cacheTime, maxCacheEntries }`，返回 `{ events, loading, error, loadedRange, refresh, cancel, invalidate, setEvents }`。它是独立的数据源 Hook（其中 `loading` 为返回状态，而非 `Scheduler` 组件属性），内部通过 `AbortSignal` 取消旧请求并自动丢弃过期响应。

## 独立核心

可通过 `@cedar-design/ui-react/scheduler/core` 使用不依赖 React 或 DOM 的纯日程计算与不可变事务工具：

```ts
import {
  applySchedulerChange,
  getSchedulerConflicts,
  layoutSchedulerEvents,
} from '@cedar-design/ui-react/scheduler/core'
```

其余日期、周期展开、资源负载与时间线布局工具同样从该子入口导出。核心层仅负责纯计算与不可变数据变换，不承担网络请求、权限鉴权或持久化存储事务。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-scheduler-axis-cell-width` | `96px` | `min-width` |
| `--c-scheduler-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-scheduler-border-color` | `var(--c-sys-color-border-default)` | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top` |
| `--c-scheduler-border-width` | `1px` | `border`, `border-bottom`, `border-inline-end`, `border-inline-start`, `border-top`, `height`, `width` |
| `--c-scheduler-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-scheduler-column-min-width` | `120px` | `grid-template-columns`, `min-width` |
| `--c-scheduler-dependency-width` | `2px` | `stroke-width` |
| `--c-scheduler-dragging-opacity` | `0.3` | `opacity` |
| `--c-scheduler-editor-width` | `440px` | 组件样式 |
| `--c-scheduler-event-accent-color` | `var(--c-scheduler-event-color)` | `border-inline-start` |
| `--c-scheduler-event-accent-width` | `3px` | `border-inline-start` |
| `--c-scheduler-event-background-color` | `var(--c-sys-color-state-selected)` | `background`, `background-color`, `background-image` |
| `--c-scheduler-event-background-image` | `linear-gradient(var(--c-scheduler-event-background-color), var(--c-scheduler-event-background-color))` | `background-image` |
| `--c-scheduler-event-color` | `var(--c-primary-6)` | `background-image`, `border-inline-start`, `color` |
| `--c-scheduler-event-font-size` | `12px` | `font-size` |
| `--c-scheduler-event-gap` | `2px` | `gap`, `height`, `margin-bottom`, `padding`, `top` |
| `--c-scheduler-event-min-height` | `20px` | `min-height`, `min-width` |
| `--c-scheduler-event-padding` | `4px` | `padding` |
| `--c-scheduler-event-border-radius` | `4px` | `border-radius` |
| `--c-scheduler-color-focus` | `var(--c-sys-color-action-primary)` | `outline` |
| `--c-scheduler-focus-width` | `2px` | `outline`, `outline-offset` |
| `--c-scheduler-font-size` | `14px` | `font-size` |
| `--c-scheduler-gap` | `12px` | `gap`, `margin-bottom`, `padding` |
| `--c-scheduler-ghost-opacity` | `0.96` | `opacity` |
| `--c-scheduler-ghost-padding` | `8px 12px` | `padding` |
| `--c-scheduler-ghost-z-index` | `2000` | `z-index` |
| `--c-scheduler-gutter-width` | `64px` | `grid-template-columns`, `min-width` |
| `--c-scheduler-header-z-index` | `4` | `z-index` |
| `--c-scheduler-heading-height` | `44px` | `min-height` |
| `--c-scheduler-lane-height` | `38px` | `height`, `top` |
| `--c-scheduler-line-height` | `1.5` | `line-height` |
| `--c-scheduler-max-height` | `720px` | `max-height` |
| `--c-scheduler-min-height` | `560px` | `min-height` |
| `--c-scheduler-mode-width` | `150px` | `width` |
| `--c-scheduler-month-cell-height` | `124px` | `height`, `min-height` |
| `--c-scheduler-muted-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-scheduler-now-color` | `var(--c-sys-color-content-danger)` | `border-top`, `color` |
| `--c-scheduler-now-width` | `2px` | `border-top` |
| `--c-scheduler-now-z-index` | `3` | `z-index` |
| `--c-scheduler-padding` | `16px` | `margin-bottom`, `padding` |
| `--c-scheduler-preview-duration` | `0ms` | `transition` |
| `--c-scheduler-preview-opacity` | `0.65` | `opacity` |
| `--c-scheduler-preview-shadow` | `0 4px 16px rgba(0, 0, 0, 0.15)` | `box-shadow` |
| `--c-scheduler-preview-z-index` | `3` | `z-index` |
| `--c-scheduler-border-radius` | `8px` | `border-radius` |
| `--c-scheduler-resize-height` | `6px` | `height`, `width` |
| `--c-scheduler-resource-width` | `150px` | `grid-template-columns`, `min-width`, `width` |
| `--c-scheduler-resource-z-index` | `2` | `z-index` |
| `--c-scheduler-background-color-selected` | `var(--c-sys-color-state-selected)` | `background` |
| `--c-scheduler-sidebar-width` | `220px` | `width` |
| `--c-scheduler-slot-height` | `36px` | `height` |
| `--c-scheduler-stack-focus-step` | `1` | `z-index` |
| `--c-scheduler-subtle-background-color` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-scheduler-timeline-min-width` | `1000px` | `min-width` |
| `--c-scheduler-today-background-color` | `var(--c-sys-color-state-selected)` | `background` |
| `--c-scheduler-today-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-scheduler-unavailable-background-color` | `var(--c-sys-color-fill-subtle)` | `background` |
| `--c-scheduler-virtual-height` | `480px` | 组件样式 |
| `--c-scheduler-weekday-count` | `7` | `grid-template-columns` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-scheduler-background-color: var(--c-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
