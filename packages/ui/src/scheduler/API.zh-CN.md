## Scheduler API

通过 `@cedar-design/ui-react/scheduler` 导入 `Scheduler`、`SchedulerProps`、`SchedulerInstance` 等组件与类型，并加载 `@cedar-design/ui-react/scheduler/style` 使用组件样式。独立子路径 `@cedar-design/ui-react/scheduler/core` 提供日程计算、业务规则和事务等相关类型及纯函数。

### 属性

外部更新正在编辑的日程时，当前草稿失效；重新打开日程会从最新记录创建草稿，上一轮编辑器的操作随即失效。异步确认期间，日程列表或日程内嵌数据发生变化也会使事务失效。校验和结果回调各自收到独立快照，包含日程元数据。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `readonly SchedulerEvent[]` | `undefined` | 受控日程列表；省略时使用非受控状态 |
| `defaultValue` | `readonly SchedulerEvent[]` | `[]` | 非受控初始日程列表 |
| `previewEvent` | `SchedulerEvent` | `undefined` | 尚未保存的新增日程占位；仅用于视觉预览，不参与数据和校验 |
| `date` | `SchedulerDate` | `-` | 受控当前定位日期（`Date \| string \| number`），使用本地日历日期 |
| `defaultDate` | `SchedulerDate` | `new Date()` | 非受控初始定位日期 |
| `mode` | `SchedulerMode` | `-` | 受控视图形态（`'day' \| 'week' \| 'month' \| 'agenda' \| 'resource-day' \| 'resource-timeline'`） |
| `defaultMode` | `SchedulerMode` | `'week'` | 非受控初始视图形态 |
| `modes` | `readonly SchedulerMode[]` | `['day', 'week', 'month', 'agenda', 'resource-day', 'resource-timeline']` | 工具栏可切换的视图列表 |
| `scale` | `'hour' \| 'day'` | `-` | 资源时间线受控刻度；`'hour'` 聚焦定位日，`'day'` 展示一周 |
| `defaultScale` | `'hour' \| 'day'` | `'day'` | 资源时间线非受控初始刻度 |
| `zoom` | `number` | `undefined` | 资源时间线受控缩放倍数，有效范围 `0.5`–`4` |
| `defaultZoom` | `number` | `1` | 资源时间线非受控初始缩放倍数 |
| `firstDayOfWeek` | `number` | `1` | 一周起始日（`0` 为周日，`0`–`6` 整数） |
| `hiddenDays` | `readonly number[]` | `[]` | 周、月和议程视图隐藏的星期（`0` 为周日，不允许隐藏全部七天） |
| `startHour` | `number` | `8` | 时间网格起始小时（`0`–`23`） |
| `endHour` | `number` | `20` | 时间网格结束小时（不含，`1`–`24`） |
| `step` | `number` | `30` | 基础时间间隔，单位分钟（能整除 `60` 的正整数） |
| `slotDuration` | `number` | `undefined` | 时间格分钟数；省略时回退 `step` |
| `snapDuration` | `number` | `undefined` | 指针拖拽吸附分钟数；省略时回退 `step` |
| `defaultDuration` | `number` | `undefined` | 新建日程默认分钟数；省略时回退 `step` |
| `initialScrollMinute` | `number` | `undefined` | 时间网格首次显示时滚动到的分钟数（`0`–`1439`）；后续不覆盖用户滚动位置 |
| `showNowIndicator` | `boolean` | `false` | 在日、周和资源日程中是否显示当前本地时间线 |
| `monthEventLimit` | `number` | `undefined` | 月视图每日直接展示的日程数；省略时按 `3` 处理，超出部分通过弹层查看 |
| `overlapEventLimit` | `number` | `undefined` | 时间网格单个重叠组直接展示数量；省略时不收敛 |
| `eventLayout` | `'stack' \| 'columns' \| ((item: Readonly<SchedulerLayoutItem>) => SchedulerEventPosition)` | `undefined` | 时间网格重叠布局；省略时周视图叠放，其余视图并排 |
| `showDateHeader` | `boolean` | `true` | 是否显示资源时间线的日期分组表头 |
| `showSidebar` | `boolean` | `true` | 是否显示侧栏（资源筛选与未排期列表） |
| `virtualListProps` | `SchedulerVirtualListProps` | `undefined` | 配置后启用资源时间线虚拟滚动；省略时保持完整渲染 |
| `resources` | `readonly SchedulerResource[]` | `[]` | 当前可见资源行/列及本地资源目录选项 |
| `resourceLabel` | `string` | `-` | 资源字段显示名（如设备、会议室）；默认使用语言包的“资源” |
| `requestResources` | `SchedulerRequestResources` | `-` | 按需远程搜索及游标分页加载资源，查询参数包含 `AbortSignal`；不改变当前可见资源行/列 |
| `resolveResources` | `SchedulerResolveResources` | `-` | 按 ID 批量补齐已选资源信息，异步请求接收 `{ signal: AbortSignal }` |
| `resourceDimensions` | `readonly SchedulerResourceDimension[]` | `[]` | 配置资源筛选维度列表 |
| `resourceFilters` | `SchedulerResourceFilters` | `undefined` | 受控资源维度筛选值 |
| `defaultResourceFilters` | `SchedulerResourceFilters` | `{}` | 非受控初始资源维度筛选值 |
| `resourceDimension` | `string` | `undefined` | 受控当前资源轴维度 ID |
| `defaultResourceDimension` | `string` | `''` | 非受控初始资源轴维度 ID |
| `resourceGroupBy` | `(resource: SchedulerResource) => string` | `-` | 按稳定分组键组织时间线资源，空字符串表示未分组 |
| `resourceGroupDimensions` | `readonly string[]` | `[]` | 资源时间线交叉复合分组维度 ID 列表（按顺序组合，至少两个不同维度） |
| `expandedKeys` | `readonly string[]` | `undefined` | 资源时间线分组受控展开键列表 |
| `defaultExpandedKeys` | `readonly string[]` | `undefined` | 资源时间线分组非受控初始展开键列表；省略时默认展开所有分组 |
| `showResourceLoad` | `boolean` | `false` | 资源时间线是否显示可见日期范围内的峰值负载 |
| `showAssignmentDetails` | `boolean` | `false` | 编辑器是否展示每个资源的占用量与角色 |
| `editable` | `boolean` | `true` | 启用内置编辑抽屉；关闭后由 `onEditorRequest` 接管新建与编辑 |
| `dragToCreate` | `boolean` | `false` | 是否允许在日、周和资源日程空白格拖选创建日程 |
| `readOnly` | `boolean` | `false` | 只读状态，允许查看和导航，禁止修改日程 |
| `disabled` | `boolean` | `false` | 禁用组件交互 |
| `selectable` | `boolean` | `false` | 是否启用日程多项选中 |
| `selectedKeys` | `readonly string[]` | `undefined` | 受控已选日程 ID 列表 |
| `defaultSelectedKeys` | `readonly string[]` | `[]` | 非受控初始已选日程 ID 列表 |
| `history` | `boolean` | `false` | 是否启用撤销与重做历史记录 |
| `historyLimit` | `number` | `20` | 历史记录步数上限 |
| `allowOverlap` | `boolean` | `true` | 是否允许同一资源在同一时段存在多个重叠日程 |
| `dependencies` | `readonly SchedulerDependency[]` | `[]` | 日程依赖关系列表，保存时校验前后时间与循环依赖 |
| `workingHours` | `readonly SchedulerWorkingHours[]` | `undefined` | 本地周工作时间；未传不限制，空数组禁止定时日程 |
| `dateWorkingHours` | `readonly SchedulerDateWorkingHours[]` | `[]` | 指定日期替换周工作时间；空 `intervals` 表示当天关闭 |
| `disabledRanges` | `readonly SchedulerDisabledRange[]` | `[]` | 不可用半开时间区间，可限定资源（如设备维护、会议室停用） |
| `rulePolicy` | `SchedulerRulePolicy` | `{}` | 规则结果处理策略（针对 `capacity`、`unavailable`、`conflict`）；默认 `'block'` 阻止，`'allow'` 忽略，`'warn'` 提醒后允许 |
| `beforeChange` | `SchedulerBeforeChange \| readonly SchedulerBeforeChange[]` | `undefined` | 单次变更提交前校验钩子；返回 `false` 取消，抛出异常触发 `onChangeError` |
| `beforeTransaction` | `SchedulerBeforeTransaction \| readonly SchedulerBeforeTransaction[]` | `undefined` | 统一事务保存钩子；设置后替代 `beforeChange`，批量操作只调用一次 |

### 渲染属性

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

### 事件回调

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

### 实例方法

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
