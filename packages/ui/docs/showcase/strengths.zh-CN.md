Cedar 的特点既体现在单个组件，也体现在跨组件的约定和业务流程中。本页整理了 23 个由现有可运行示例支撑的设计特点，覆盖**体系级特点、场景组合能力、交互与数据特点、业务组件特点与工程保障**。

## 演示时先讲什么

- **跨组件一致性**：一起切换输入、选择和日期字段的尺寸、变体，观察一组字段如何遵循共同约定。
- **阅读与编辑闭环**：修改、取消、确认及拒绝后重试，核对临时输入与已保存数据。
- **业务数据接入**：从 ID 回显、搜索候选到人员操作，展示字段如何连接业务模型与服务。
- **复杂业务组合**：操作列管理、上传准备与排期事务，观察保存、失败恢复和自定义接入。

## 体系级特点

### 1. 桌面与移动沿用同一套公共约定

公共尺寸、变体、受控值绑定与主题语言对齐，端侧信息密度和操作形态按输入设备分别适配：Cedar 在字段附近展开编辑，Maple 选择与日期时间进入 Popup 确认草稿。

[体验桌面与移动对照](doc:showcase/cross-platform) · 相关组件：[Button 按钮](doc:components/button)、[Input 输入框](doc:components/input)、[Select 下拉框](doc:components/select)、[Form 表单](doc:components/form)

### 2. 主题从品牌种子延伸到共享原型与局部覆盖

品牌色阶、语义颜色、共享组件原型（`--c-sys-popup-*`、`--c-sys-option-*`）与单组件变量四层解耦，支持 `Themes.fromSeed` OKLCH 种子生成、亮暗模式切换及嵌套 `ThemeProvider` 局部覆盖。

[打开主题定制](doc:themes) · 相关组件：[ConfigProvider 全局配置](doc:components/config-provider)、[ThemeProvider 局部主题](doc:components/theme-provider)、[FieldDecorator 字段外壳](doc:components/field-decorator)

### 3. 跨控件保持字段外观与几何一致

`Input`、`Select`、`Cascader`、日期与时间字段通过共同的 `FieldDecorator` 外壳组织五档尺寸（`xs`–`xl`）、三种变体（`outline` / `filled` / `standard`）、前后缀与清除按钮。

[打开 FieldDecorator 示例](doc:components/field-decorator) · 相关组件：[FieldDecorator 字段外壳](doc:components/field-decorator)、[Input 输入框](doc:components/input)、[Textarea 文本域](doc:components/textarea)、[Select 下拉框](doc:components/select)、[Date 日期](doc:components/date)

### 4. 同一字段承接阅读与编辑

`Form`、`Form.Item` 与字段级支持继承 `readPretty`、`emptyText` 与 `editMode`（`direct` / `click` / `dblclick`），单字段可按需覆盖父级配置。

[体验一致的表单](doc:showcase/forms) · 相关组件：[Form 表单](doc:components/form)、[InputNumber 数字输入](doc:components/input-number)、[PeopleSelect 人员选择](doc:components/people-select)、[Upload 上传](doc:components/upload)

### 5. 日期时间字段与独立面板分层使用

带触发器的表单字段（`Date`、`DateRange`、`Time`、`TimeRange`）与可内嵌的独立面板（`DatePicker`、`DateRangePicker`、`TimePicker`、`TimeRangePicker`）职责清晰，共享统一的日期禁用、快捷项与区间分组契约。

[打开 Date 文档](doc:components/date) · [打开 DateRange 文档](doc:components/date-range) · [打开 Time 文档](doc:components/time) · [打开 TimeRange 文档](doc:components/time-range)

## 场景组合能力

### 6. 筛选、行操作和统计来自同一份业务数据

条件查询、状态变更、空结果恢复与统计指标共享单一数据源，支持从筛选到处置的完整闭环。

[打开数据工作台](doc:showcase/data-workbench) · 相关组件：[Table 表格](doc:components/table)、[FilterForm 筛选表单](doc:components/filter-form)

### 7. 从字段校验走到预览确认、失败保留草稿与重试

将 `Form` 校验、预览核对与异步保存组合为完整工作流：保存失败时保留用户输入草稿，重试成功后才写入提交记录。

[打开一致的表单体验](doc:showcase/forms) · 相关组件：[Form 表单](doc:components/form)、[Input 输入框](doc:components/input)、[Select 下拉框](doc:components/select)

## 交互与数据特点

### 8. 编辑过程具有草稿、异步确认和失败恢复语义

原位延迟编辑（`click` / `dblclick`）与 `beforeCommit` 守卫严格区分临时草稿与已提交模型，确认失败时保留编辑态供用户直接修正。

[打开 Form 文档](doc:components/form) · 相关组件：[Form 表单](doc:components/form)、[Switch 开关](doc:components/switch)、[Input 输入框](doc:components/input)

### 9. 候选高亮、搜索词、草稿与业务提交值严格分离

展开下拉面板、输入过滤词或键盘上下高亮候选时不会误触发表单提交，仅在确认选中后按编辑模式更新业务模型。

[打开 Select 文档](doc:components/select) · 相关组件：[Select 下拉框](doc:components/select)、[AutoComplete 自动补全](doc:components/auto-complete)、[Cascader 级联选择](doc:components/cascader)、[TreeSelect 树选择](doc:components/tree-select)

### 10. 远程搜索与已选 ID 回显分工

候选查询请求与已选 ID 详情回显分别接入业务函数，自动中止过期请求并隔离竞态结果。

[打开异步数据选择](doc:showcase/async-selection) · 相关组件：[PeopleSelect 人员选择](doc:components/people-select)、[Select 下拉框](doc:components/select)

### 11. 数值显示格式与业务数字分离

`InputNumber` 通过 `formatter` / `parser` 分离展示文本与数值解析，配合精度、步长与上下界共同约束最终 `number` 模型。

[打开 InputNumber 文档](doc:components/input-number)

### 12. 上传准备、取消与替换竞态有明确隔离

`Upload` 在 `beforeAdd` 异步校验、手动上传、取消与失败重试之间隔离失效句柄，文件替换后自动重新校验数量与格式限制。

[打开 Upload 文档](doc:components/upload)

### 13. 浮层开合、异步关闭守卫与焦点恢复按职责协同

`Dialog`、`Drawer`、`Popconfirm` 的 `beforeClose` 支持 `AbortSignal` 与异步等待反馈，嵌套浮层按栈顶逐层响应 `Escape` 并恢复触发器焦点。

[体验加载与等待](doc:showcase/loading) · 相关组件：[Dialog 对话框](doc:components/dialog)、[Drawer 抽屉](doc:components/drawer)、[Popconfirm 气泡确认框](doc:components/popconfirm)、[Trigger 浮层触发](doc:components/trigger)

## 业务组件特点

### 14. 人员字段可注入自定义业务操作

`PeopleSelect` 复用标准选择外壳，同时开放头像、部门信息与阅读态快捷联系按钮插槽，不强绑特定通讯 SDK。

[打开 PeopleSelect 文档](doc:components/people-select)

### 15. 表格列管理是独立可组合能力

`TableColumnManager` 与 `useTableColumnManager` 将列显隐、分组、排序、冻结与列宽回写为纯数据结构，由业务自主决定存入 `localStorage` 或后端接口。

[打开 TableColumnManager 文档](doc:components/table-column-manager)

### 16. 表格配置直接关联强类型业务行

`defineTableConfig<Row>()` 让列定义、排序筛选与自定义单元格渲染共享完整的业务行 TypeScript 类型推导。

[打开 Table 文档](doc:components/table)

### 17. 文件读取、目录拖拽、剪贴板与自定义上传分层接入

未配置远端上传接口时可作为纯本地文件/目录/剪贴板采集器使用，也可通过 `useUploader` 接入完全自定义的业务上传界面。

[打开 Upload 文档](doc:components/upload)

### 18. 排期内置人员与设备的统一资源容量模型

`Scheduler` 以统一资源模型表达人员、工位、设备与会议室，支持并发容量上限、工作时段与维护窗口约束。

[体验资源排期](doc:showcase/scheduling) · [打开 Scheduler 文档](doc:components/scheduler)

### 19. 排期支持原子批量事务与撤销重做

`scheduler.transaction(...)` 以批量变更后的最终状态做整体冲突校验，配合异步保存与 `undo()` / `redo()` 构成完整排班闭环。

[打开 Scheduler 文档](doc:components/scheduler)

### 20. 排期可表达任务依赖、里程碑与资源负载

资源时间线视图支持前后置依赖连线、零时长里程碑、多级时间缩放与资源负载汇总。

[打开 Scheduler 文档](doc:components/scheduler)

### 21. 排期适配器连接 RRULE、时区与 iCalendar 导入导出

`@cedar-design/ui-react/scheduler/adapters` 独立提供 `RRULE` 重复规则展开、IANA 时区夏令时换算、`.ics` 导入导出与打印 HTML 生成，不增加核心包体积。

[打开 Scheduler 文档](doc:components/scheduler)

## 工程保障

### 22. 核心无头逻辑可脱离默认界面独立复用

`useUploader`、`useTableColumnManager`、`@cedar-design/ui-react/table/core` 与 `@cedar-design/ui-react/scheduler/core` 均可单独按子路径导入，供深度定制界面复用。

### 23. 复杂异步交互显式处理停用、卸载与 React 19 `<Activity>` 保活

搜索防抖、异步选项请求、输入组字、虚拟滚动与排期拖拽在组件卸载或 `<Activity mode="hidden">` 时自动中止旧任务，杜绝过期状态回写。

## 继续逐项比较

前往 [逐组件对照](doc:showcase/components) 按组件分类检索全部现有交互示例与功能覆盖。
