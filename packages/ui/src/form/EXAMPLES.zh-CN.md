具有数据收集、校验和提交功能的表单，搭配 `FormItem` 使用。标签由 `FormItem` 的 `label` 属性负责渲染，控件本身只提供占位文案；输入与选择字段默认使用 `outline` 外观。

## 基础示例

### 基础用法

<demo src="./__demos__/FormBasic.zh-CN.tsx"></demo>

## 表单外观与布局

### 全局禁用

通过 `disabled` 属性可以禁用整个表单。

<demo src="./__demos__/FormDisabled.zh-CN.tsx"></demo>

### 表单布局

切换 `layout`、`contentAlign` 与 `direct / click / dblclick` 编辑方式及独立的 `readPretty` 阅读开关，观察标签、字段值和长文字换行的对齐效果。备注项可单独覆盖布局，已有输入数据在切换时保留。

<demo src="./__demos__/FormLayoutState.zh-CN.tsx"></demo>

### 标签与内容装饰

<demo src="./__demos__/FormDecoration.zh-CN.tsx"></demo>

### 额外信息和帮助信息

可以使用 `extra` 添加额外信息；在外部自定义提示时可使用 `help` 属性，`danger` 状态下校验信息优先展示。

<demo src="./__demos__/FormExtra.zh-CN.tsx"></demo>

### 局部表单分区

仅将现场处置 SOP、安全须知和处置要点放入分区，页面使用 Divider 分隔后续字段。切换标题线、仅标题、描边分区三种风格或切换标题标记时，已填内容会保留。

<demo src="./__demos__/FormSection.zh-CN.tsx"></demo>

### 分区标题操作

通过 `extra` 在标题右侧放置操作。“引用模板”填充现场处置字段，“清空”只清空当前分区，分区外的技能等级保持不变。

<demo src="./__demos__/FormSectionActions.zh-CN.tsx"></demo>

### 标签宽度方案对比

切换自动测量、响应式栅格和固定宽度，三种方案共用同一份表单数据。改变最长标签或隐藏联系方式字段，观察其余控件重新对齐。

<demo src="./__demos__/FormLabelWidths.zh-CN.tsx"></demo>

## 字段与数据模型

### 嵌套数据

展示了合并校验、独立校验与多级嵌套字段路径的用法。使用栅格布局时可设置 `contentFlex={false}` 关闭内容区的 flex 布局。

<demo src="./__demos__/FormNestedData.zh-CN.tsx"></demo>

### 栅格布局

使用栅格布局排列表单项时，可通过 `labelColFlex` 传入带单位字符串指定标签宽度，或传入数字表示 `Col` 的伸缩比例。

### 文本与数值字段

<demo src="./__demos__/FormFieldText.zh-CN.tsx"></demo>

### 开关与勾选字段

<demo src="./__demos__/FormFieldChoice.zh-CN.tsx"></demo>

### 下拉选择字段

<demo src="./__demos__/FormFieldSelection.zh-CN.tsx"></demo>

### 层级选择字段

<demo src="./__demos__/FormFieldTree.zh-CN.tsx"></demo>

### 日期字段

<demo src="./__demos__/FormFieldDate.zh-CN.tsx"></demo>

### 时间字段

<demo src="./__demos__/FormFieldTime.zh-CN.tsx"></demo>

### 进度与评分字段

<demo src="./__demos__/FormFieldRating.zh-CN.tsx"></demo>

### 附件字段

<demo src="./__demos__/FormFieldUpload.zh-CN.tsx"></demo>

### 专用字段

<demo src="./__demos__/FormFieldSpecialized.zh-CN.tsx"></demo>

## 校验与提交

### 验证表单

展示了表单校验规则与重置的使用方法。

<demo src="./__demos__/FormValidate.zh-CN.tsx"></demo>

### 跨字段校验与原生提交

暂停跨字段校验可手动返回结果模拟异步校验；未暂停时确认规则立即比较当前源代码。原生重置会清空模型、反馈和上次提交值，提交次数累计保留。

<demo src="./__demos__/CrossFieldSubmit.zh-CN.tsx"></demo>

### 清空时校验

`validateTrigger="clear"` 只在点击控件清空按钮时触发校验；普通输入不会触发。

<demo src="./__demos__/FormClearTrigger.zh-CN.tsx"></demo>

### 空值标记与必填校验

接口用 `-1` 表示未选择。校验初始 `-1` 会显示必填错误，选择部门后再次校验通过；点击清空回到 `-1` 后再次校验失败。

<demo src="./__demos__/FormEmptyValuesValidation.zh-CN.tsx"></demo>

### 自定义表单校验状态

开启 `feedback` 可以让部分输入组件展示当前状态信息。

<demo src="./__demos__/FormFeedback.zh-CN.tsx"></demo>

## 字段呈现与交互

### 交互状态切换

调整禁用、只读状态并观察同一表单项的外观变化；显式状态不改变实际校验结果。

<demo src="./__demos__/FormStateLab.zh-CN.tsx"></demo>

### 字段展示与确认提交

Form、FormItem 和字段支持 `editMode` 与 `readPretty` 继承，按字段 > FormItem > Form 的优先级生效。

<demo src="./__demos__/FormFieldPresentation.zh-CN.tsx"></demo>

### 原位编辑的提交与切换

`click` / `dblclick` 共用事务逻辑：点击外部、`Tab` 离开或切换字段时先尝试保存，成功后关闭；校验失败或 `beforeCommit` 拒绝时保留草稿和错误，并阻止打开其他字段。同一文档同时只打开一个原位编辑器，包括不同 `Form` 和独立字段。字段挂载到 `document.body` 的选项、日期和时间面板属于内部区域，选值不会误触外部保存。

内层面板打开时，`Enter` 优先选值，`Esc` 只关闭最上层面板并回到控件、保留字段草稿；面板关闭后，`Enter` 保存，`Esc` 取消并恢复原值。多行文本保留 `Enter` 换行，`Ctrl/Cmd + Enter` 保存；输入法组词期间的 `Enter` 不提交。异步确认期间禁止重复确认、取消和切换；重置会终止保存及等待中的切换，迟到的结果不会写回。

### 阅读空文案与配置继承

初始为阅读模式，姓名继承 Form 的默认 `"-"`，编号使用 FormItem 的 `"未分配"`，昵称使用字段的 `"匿名"`，数量 `0` 保持可见。切换空文案只影响继承的字段；切换阅读/编辑不改模型。

<demo src="./__demos__/FormReadingPlaceholders.zh-CN.tsx"></demo>

### 校验展示状态

显式 `validateStatus` 控制表单项的展示外观，仅在 `danger` 状态优先显示错误信息，其他状态显示 `help`。

<demo src="./__demos__/FormPresentationStatus.zh-CN.tsx"></demo>

### 桌面与移动的同场景展示

桌面字段在当前位置展开面板；选择后观察已提交模型。

<demo src="./__demos__/FormPlatformPresentation.zh-CN.tsx"></demo>

### 独立面板操作区

通过 `actions` 自定义日期时间面板底部的操作按钮区。

<demo src="./__demos__/FormFieldPanelActions.zh-CN.tsx"></demo>

### 滚动到指定表单字段

展示了提交校验自动滚动到第一个错误字段和手动调用 `scrollToField` 滚动到指定字段的方法。

<demo src="./__demos__/FormScrollAssign.zh-CN.tsx"></demo>

### 确认事件来源

<demo src="./__demos__/FormChangeSource.zh-CN.tsx"></demo>

## 动态与异步字段

### 动态表单

通过数据动态控制表单内容。

<demo src="./__demos__/FormDynamic.zh-CN.tsx"></demo>

### 表单异步校验

本地模拟异步校验，用户名输入 `admin` 后提交通过，其他值显示错误；重置会取消等待中的校验并恢复初始状态。

<demo src="./__demos__/FormAsyncValidate.zh-CN.tsx"></demo>

### 多字段异步聚合

两个独立本地 Promise 规则分别校验用户名和代码，可按不同顺序返回结果或通过原生提交观察聚合状态。

<demo src="./__demos__/FormAsyncFields.zh-CN.tsx"></demo>

### 禁用、只读与异步确认

在 `beforeCommit` 异步保存期间切换失败、重置、禁用或只读，观察草稿是否提交或被取消。

<demo src="./__demos__/FormPresentationState.zh-CN.tsx"></demo>

### 异步校验的返回顺序

主动调用 `validateField` 或 `validate` 后可继续修改字段并发起新校验；先返回最新结果再返回最早结果，旧错误不会覆盖最新字段状态。

<demo src="./__demos__/FormAsyncRace.zh-CN.tsx"></demo>

### 日期范围的跨页边界

比较日期、月份和年份范围的禁用边界：禁用 `2027-01-01`、`2026-12`、`2100` 年，禁用项不能作为端点但范围可以跨过它们。

<demo src="./__demos__/FormFieldRangeBoundaries.zh-CN.tsx"></demo>

### 异步提交的输入归属

原生异步提交等待期间修改输入，旧结果返回时不会触发提交事件；重新提交最新输入后才会正常通知。

<demo src="./__demos__/FormSubmitInputs.zh-CN.tsx"></demo>

### 动态字段与重置初值

复用同一个 `FormItem` 时，`field` 变化会自动释放旧字段注册并注册新的非空字段，每个字段路径在该实例内保留首次可用初值。

<demo src="./__demos__/FormFieldIdentity.zh-CN.tsx"></demo>

### 五档密度与项目间距

`xs` / `sm` / `md` / `lg` / `xl` 通过 `size` 选择对应尺寸几何；所有尺寸的表单项下间距默认均为 `16px`，控件高度和标签字号随 `size` 变化。项目下间距和校验文案预留高度共同使用 `--c-form-size-*-item-margin-bottom`；`inline` 布局使用独立的 `--c-form-inline-item-margin-bottom`，错误与帮助文案不会重复叠加下间距。

| 变量 | 默认值 |
| --- | --- |
| `--c-form-size-xl-height` | `var(--c-size-xl)` |
| `--c-form-size-xl-label-font-size` | `var(--c-sys-font-size-lg)` |
| `--c-form-size-xl-item-margin-bottom` | `var(--c-spacing-7)` |

### edit-mode 继承规则

`Form` 支持 `editMode`（`direct` / `click` / `dblclick`）；未设置时保留字段各自的默认值，`FormItem` 和字段继承上层显式设置的值，并以字段显式配置优先。`readPretty` 为独立布尔属性，与 `readOnly`、`disabled` 同级，按字段 > `FormItem` > `Form` 继承（显式 `false` 可覆盖上层），默认 `false`，纯阅读模式下不渲染编辑器。确认编辑尚未结束时整表提交会失败并保留草稿；重置会取消编辑。

## 业务流程

### 巡检任务完整流程

填写、校验、确认、模拟失败与重试；返回修改不会覆盖已提交记录。

<demo src="./__demos__/InspectionTaskWorkflow.zh-CN.tsx"></demo>
