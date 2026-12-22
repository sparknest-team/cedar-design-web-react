日程调度组件，用于日历排期展示与编辑。资源是可选关联，可表示人员、设备或会议室，也可完全不关联资源；内置编辑器与资源筛选，支持通过 `value` 与 `onValueChange` 受控管理日程列表（或用 `defaultValue` 非受控初始化），日期计算、重叠布局、资源分配与规则校验可独立调用，轻量日期展示与选择继续由 Calendar 承担。

| 目标 | 从这里开始 |
| --- | --- |
| 只展示或编辑日期与时间 | 基础用法、不关联资源的计划 |
| 给人员或设备排期 | 资源与任务分配 |
| 加载后端日程、保存修改 | 按范围远程加载、异步保存与自定义编辑器 |
| 设置休假、重复与可用时间 | 工作时间与容量、重复日程与日历 |
| 大规模排期、事务和完整业务 | 大量资源与虚拟滚动、多选与批量事务、业务组合与集成 |

## 基础示例

### 基础用法

<demo src="./__demos__/SchedulerBasic.zh-CN.tsx"></demo>

## 视图与布局

### 布局分组与自定义宽度

<demo src="./__demos__/SchedulerGroupedLayout.zh-CN.tsx"></demo>

### 不关联资源的计划

<demo src="./__demos__/SchedulerNoResources.zh-CN.tsx"></demo>

### 资源周计划

<demo src="./__demos__/SchedulerResourceWeek.zh-CN.tsx"></demo>

### 资源时间线

<demo src="./__demos__/SchedulerTimelineDays.zh-CN.tsx"></demo>

### 隐藏周末与指定星期

<demo src="./__demos__/SchedulerHiddenDays.zh-CN.tsx"></demo>

### 现在时间线

<demo src="./__demos__/SchedulerNow.zh-CN.tsx"></demo>

### 时间线缩放与资源分组

按资源维度分组。缩放和切换刻度只影响视图。

<demo src="./__demos__/ScheduleResourcesDemo.zh-CN.tsx"></demo>

### 重叠日程错位叠放

<demo src="./__demos__/SchedulerStacks.zh-CN.tsx"></demo>

## 资源与任务分配

### 多人分配

同一个班次显示在两位人员的列中。更改其中一张卡片的名称，两列会同步更新。

<demo src="./__demos__/SchedulerMultiAssignment.zh-CN.tsx"></demo>

### 交叉分组：站下展开人员

组合筛选站点和人员，再切换为按站点或按人员优先分组。

<demo src="./__demos__/SchedulerCrossGroups.zh-CN.tsx"></demo>

### 多资源维度：站与人

使用维度选择器切换站点列和人员列。两个维度分别保留各自的筛选条件。

<demo src="./__demos__/SchedulerResourceDimensions.zh-CN.tsx"></demo>

### 独立任务分配

每次分配有独立的 ID 和时段。应用使用任务 ID 将这些分配关联起来。

<demo src="./__demos__/SchedulerIndependentAssignments.zh-CN.tsx"></demo>

### 占用量与资源负载

两项重叠分配各占用 0.5 个单位，合计达到设备容量。切换容量策略，再尝试在同一时段新增占用。

<demo src="./__demos__/SchedulerAssignmentLoad.zh-CN.tsx"></demo>

### 大量资源与虚拟滚动

<demo src="./__demos__/VirtualScheduleDemo.zh-CN.tsx"></demo>

## 工作时间与容量

### 周期与指定日期可用时段

<demo src="./__demos__/SchedulerHours.zh-CN.tsx"></demo>

### 维护禁用时段

<demo src="./__demos__/SchedulerMaintenance.zh-CN.tsx"></demo>

### 资源并发容量

<demo src="./__demos__/SchedulerResourceCapacity.zh-CN.tsx"></demo>

## 重复日程与日历

### 重复日程与本次例外

在周视图修改或删除一次会议，观察其他实例保持原样。恢复例外后，单独新建的安排仍然保留。

<demo src="./__demos__/SchedulerRecurrenceExceptions.zh-CN.tsx"></demo>

### 每月、每年重复

对比每月 31 日与每年 2 月 29 日。选择遇到不存在的日期时跳过，或改为当月最后一天。

<demo src="./__demos__/SchedulerCalendarRecurrence.zh-CN.tsx"></demo>

### 企业休假与补班日历

将周五设为假期，周六设为补班日。月末结算随最后一个工作日移动，休假日期会拒绝新增占用。

<demo src="./__demos__/SchedulerBusinessCalendar.zh-CN.tsx"></demo>

### 修改本次及以后

选择拆分起点后，将该日期起的日程改名或取消。更早的会议保留原名称和时间。

<demo src="./__demos__/SchedulerRecurrenceFollowing.zh-CN.tsx"></demo>

### RRULE、时区与夏令时

<demo src="./__demos__/ZonedRecurrenceDemo.zh-CN.tsx"></demo>

## 编辑与交互

### 拖拽虚影与实时拉伸

将任一卡片拖到另一工作区，或拖动上下边缘按 15 分钟调整起止时间。按 Escape 取消预览。

<demo src="./__demos__/SchedulerDragFeedback.zh-CN.tsx"></demo>

### 复制日程

可复制定时、全天或未排期的日程。草稿使用新 ID。调整时间后保存，也可以取消草稿。

<demo src="./__demos__/SchedulerDuplicateEvents.zh-CN.tsx"></demo>

### 单击日程直接弹窗

单击堆叠的卡片打开弹窗。可以保存、取消，也可以切到只读状态查看。

<demo src="./__demos__/SchedulerEventDialog.zh-CN.tsx"></demo>

### Popover 摘要与高级编辑

单击日程查看摘要，或单击空时段快速新建。选择高级编辑打开完整表单。

<demo src="./__demos__/SchedulerEventPopover.zh-CN.tsx"></demo>

### 自定义卡片拖入新增

将可复用模板拖到时间格。确认草稿后生成新日程，取消后仍可继续拖入模板。

<demo src="./__demos__/SchedulerTemplateCards.zh-CN.tsx"></demo>

### 自定义日程与只读

根据业务类型设置日程卡片的颜色、图案与编辑权限。可以模拟保存失败，并展开查看最近一次请求的内容。

<demo src="./__demos__/SchedulerCustomEvent.zh-CN.tsx"></demo>

### 自定义新建 / 编辑表单

<demo src="./__demos__/CustomShiftEditorDemo.zh-CN.tsx"></demo>

### 完全自定义弹窗 / 页面

单击日程或拖入模板，在日历之外的独立表单编辑。提交仍经过 Scheduler 的校验和保存钩子。

<demo src="./__demos__/SchedulerExternalEditor.zh-CN.tsx"></demo>

### 多选、批量操作与撤销重做

<demo src="./__demos__/ScheduleBatchDemo.zh-CN.tsx"></demo>

### 原子事务交换

<demo src="./__demos__/SchedulerAtomicSwap.zh-CN.tsx"></demo>

### 批量与事务约定

| 属性 | 说明 | 默认值 |
| --- | --- | --- |
| `selectable` | 展示多选模式开关；开启模式后点击卡片切换选中，暂停卡片拖拽 | `false` |
| `selectedKeys` | 受控选中日程 ID，配合 `onSelectedKeysChange` 更新；共享日程只计一次 | `undefined` |
| `defaultSelectedKeys` | 非受控初始选中日程 ID；共享日程只计一次 | `[]` |
| `history` | 开启本地撤销/重做，展示工具栏历史按钮 | `false` |
| `historyLimit` | 最多保留历史条数，正整数 | `20` |
| `beforeTransaction` | 一次性校验或保存整笔事务；返回 `false` 取消，抛出异常保留原数据 | `undefined` |

| 实例方法（`ref`） | 说明 |
| --- | --- |
| `transaction(changes): Promise<boolean>` | 原子提交多条 `create` / `update` / `remove` / `move` / `resize`；每个 ID 只能出现一次 |
| `undo(): Promise<boolean>` | 撤销最近一次已接受变更，重新经过规则与保存钩子 |
| `redo(): Promise<boolean>` | 重做最近一次撤销 |
| `canUndo` / `canRedo` | 当前是否存在可撤销/可重做的历史记录 |

`onTransaction(events, context)` 与 `onTransactionError(error, context)` 提供事务结果通知，`context` 包含 `action`（`'change' \| 'undo' \| 'redo'`）、`changes`、`previousValue` 和 `value`。单条 `onChange` / `onChangeError` 仅在事务只含一条变更时触发，多条变更不会逐条触发。

通过 `beforeTransaction` 原子保存单条、批量、撤销和重做操作；仅配置 `beforeChange` 时只能处理单条操作，多条批量事务会返回 `transaction-hook-required`。受控模式下，父组件通过 `onValueChange` 接受提案后才记录历史；若拒绝提案或外部改写 `value`，本地历史会清空以避免覆盖外部修改。

### 拖选、吸附间隔与月历更多日程

<demo src="./__demos__/SelectRange.zh-CN.tsx"></demo>

### 依赖、里程碑与时间线缩放

查看准备、执行与验收的依赖。将执行日程移到准备结束前会被拒绝。里程碑不占用容量，缩放保留视口中心时间。

<demo src="./__demos__/SchedulerAdvancedPlanning.zh-CN.tsx"></demo>

## 异步加载与保存

### 异步目录、分页与 ID 回显

<demo src="./__demos__/RemoteResourceDemo.zh-CN.tsx"></demo>

### 按范围远程加载

翻页时按可见日期加载日程。可返回已访问日期观察缓存，模拟加载失败后重试，或快速翻页验证慢响应不会覆盖当前日期。

<demo src="./__demos__/SchedulerRemoteRange.zh-CN.tsx"></demo>

### 异步保存

<demo src="./__demos__/ScheduleEditorDemo.zh-CN.tsx"></demo>

## 业务组合与集成

### 设备排期与工单

把工单拖入设备时间列并确认。维护中的扫描仪不可排期，重叠的设备分配会被拒绝。

<demo src="./__demos__/SchedulerEquipment.zh-CN.tsx"></demo>

### 外部日历、模拟协同、ICS 与打印

在保存期间模拟远端更新，观察版本冲突。可以导入、导出 iCalendar 文本，也可以在独立窗口打印日程。

<demo src="./__demos__/SchedulerCalendarIntegration.zh-CN.tsx"></demo>

### 出勤详情、打卡与关单

从日程摘要按元数据 ID 打开出勤记录。关单后，日程改为显示实际签到和签退时段。

<demo src="./__demos__/SchedulerAttendanceDetails.zh-CN.tsx"></demo>

### 任务日历组合工作台

按人员或设备筛选日历。选中任务后可新建出勤单，也可拖入现有出勤单。工作台支持改期、录入实际工时和关单。查看者角色可查阅出勤单。

<demo src="./__demos__/SchedulerTaskWorkbench.zh-CN.tsx"></demo>
