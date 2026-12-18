具有数据收集、校验和提交功能的表单，搭配 `FormItem` 使用。标签由 `FormItem` 的 `label` 属性负责渲染，控件本身只提供占位文案；输入与选择字段默认使用 `outline` 外观。

## 基础示例

### 基础用法

<demo src="__demos__/FormBasic.zh-CN.tsx"></demo>

## 表单外观与布局

### 全局禁用

通过 `disabled` 属性可以禁用整个表单。

<demo src="__demos__/FormDisabled.zh-CN.tsx"></demo>

### 表单布局

切换 `layout`、`contentAlign` 与 `direct / click / dblclick` 编辑方式及独立的 `readPretty` 阅读开关，观察标签、字段值和长文字换行的对齐效果。备注项可单独覆盖布局，已有输入数据在切换时保留。

<demo src="__demos__/FormLayoutState.zh-CN.tsx"></demo>

### 标签与内容装饰

<demo src="__demos__/FormDecoration.zh-CN.tsx"></demo>

### 额外信息和帮助信息

可以使用 `extra` 添加额外信息；在外部自定义提示时可使用 `help` 属性或插槽，`danger` 状态下校验信息优先展示。

<demo src="__demos__/FormExtra.zh-CN.tsx"></demo>

### 局部表单分区

仅将现场处置 SOP、安全须知和处置要点放入分区，页面使用 Divider 分隔后续字段。切换标题线、仅标题、描边分区三种风格或切换标题标记时，已填内容会保留。

<demo src="__demos__/FormSection.zh-CN.tsx"></demo>

### 分区标题操作

通过 `extra` 在标题右侧放置操作。“引用模板”填充现场处置字段，“清空”只清空当前分区，分区外的技能等级保持不变。

<demo src="__demos__/FormSectionActions.zh-CN.tsx"></demo>

### 标签宽度方案对比

切换自动测量、响应式栅格和固定宽度，三种方案共用同一份表单数据。改变最长标签或隐藏联系人字段，观察其余控件重新对齐。

<demo src="__demos__/FormLabelWidths.zh-CN.tsx"></demo>

## 字段与数据模型

### 嵌套数据

展示了合并校验、独立校验与多级嵌套字段路径的用法。使用 Grid 布局时可设置 `contentFlex={false}` 关闭内容区的 flex 布局。

<demo src="__demos__/FormNestedData.zh-CN.tsx"></demo>

### 文本与数值字段

编辑单行文本、多行说明、数量和六位验证码，查看提交后的表单模型。

<demo src="__demos__/FormFieldText.zh-CN.tsx"></demo>

### 开关与勾选字段

在同一表单里切换开关、单个复选框、复选框组和单选组的编辑方式。确认后的值会更新下方模型。

<demo src="__demos__/FormFieldChoice.zh-CN.tsx"></demo>

### 下拉选择字段

尝试筛选分组选项、选择最多三台设备、输入团队名称或清空人员字段。

<demo src="__demos__/FormFieldSelection.zh-CN.tsx"></demo>

### 层级选择字段

筛选并选择地区或树节点，比较单选和多选写回表单的值。

<demo src="__demos__/FormFieldTree.zh-CN.tsx"></demo>

### 日期字段

对比单日期、日期范围、日期时间和日期时间范围。切换表单的编辑方式时，四个字段继续使用各自已提交的值。

<demo src="__demos__/FormFieldDate.zh-CN.tsx"></demo>

### 时间字段

用同一个表单编辑单个时间与时间范围。切换直输和延迟编辑，观察确认后的时分写回模型。

<demo src="__demos__/FormFieldTime.zh-CN.tsx"></demo>

### 进度与评分字段

修改进度和评分，查看两项提交值如何写回同一个表单模型。

<demo src="__demos__/FormFieldRating.zh-CN.tsx"></demo>

### 附件字段

在本地添加或移除附件，确认编辑后在下方查看文件名和状态。

<demo src="__demos__/FormFieldUpload.zh-CN.tsx"></demo>

### 专用字段

在同一表单里切换密码、标签、搜索、颜色、穿梭框、提及与人员多选的编辑方式，观察提交后的模型输出。

<demo src="__demos__/FormFieldSpecialized.zh-CN.tsx"></demo>

## 校验与提交

### 验证表单

展示了表单校验规则与重置的使用方法。

<demo src="__demos__/FormValidate.zh-CN.tsx"></demo>

### 跨字段校验与原生提交

<demo src="__demos__/CrossFieldSubmit.zh-CN.tsx"></demo>

### 清空时校验

`validateTrigger="clear"` 只在点击控件清空按钮时触发校验；普通输入不会触发。

<demo src="__demos__/FormClearTrigger.zh-CN.tsx"></demo>

### 空值标记与必填校验

接口用 `-1` 表示未选择。校验初始 `-1` 会显示必填错误，选择部门后再次校验通过；点击清空回到 `-1` 后再次校验失败。

<demo src="__demos__/FormEmptyValuesValidation.zh-CN.tsx"></demo>

### 自定义表单校验状态

开启 `feedback` 可以让部分输入组件展示当前状态信息。

<demo src="__demos__/FormFeedback.zh-CN.tsx"></demo>

## 字段呈现与交互

### 交互状态切换

调整禁用、只读状态并观察同一表单项的外观变化；显式状态不改变实际校验结果。

<demo src="__demos__/FormStateLab.zh-CN.tsx"></demo>

### 字段展示与确认提交

Form、FormItem 和字段支持 `editMode` 与 `readPretty` 继承，按字段 > FormItem > Form 的优先级生效。

<demo src="__demos__/FormFieldPresentation.zh-CN.tsx"></demo>

### 阅读空文案与配置继承

空白字段分别继承表单、表单项或输入框的空值文案。修改表单文案，再切换阅读和编辑模式。

<demo src="__demos__/FormReadingPlaceholders.zh-CN.tsx"></demo>

### 校验展示状态

显式 `validateStatus` 控制表单项的展示外观，仅在错误态下隐藏帮助文案并优先显示错误提示。

<demo src="__demos__/FormPresentationStatus.zh-CN.tsx"></demo>

### 桌面与移动的同场景展示

桌面字段在当前位置展开面板；选择后观察已提交模型。

<demo src="__demos__/FormPlatformPresentation.zh-CN.tsx"></demo>

### 独立面板操作区

通过 `actions` 自定义日期时间面板底部的操作按钮区。

<demo src="__demos__/FormFieldPanelActions.zh-CN.tsx"></demo>

### 滚动到指定表单字段

展示了提交校验自动滚动到第一个错误字段和手动调用 `scrollToField` 滚动到指定字段的方法。

<demo src="__demos__/FormScrollAssign.zh-CN.tsx"></demo>

### 确认事件来源

<demo src="__demos__/FormChangeSource.zh-CN.tsx"></demo>

## 动态与异步字段

### 动态表单

通过数据动态增删表单项。

<demo src="__demos__/FormDynamic.zh-CN.tsx"></demo>

### 表单异步校验

本地模拟异步校验，用户名输入 `admin` 后提交通过，其他值显示错误；重置会取消等待中的校验并恢复初始状态。

<demo src="__demos__/FormAsyncValidate.zh-CN.tsx"></demo>

### 多字段异步聚合

两个独立本地 Promise 规则分别校验用户名和代码，可按不同顺序返回结果或通过原生提交观察聚合状态。

<demo src="__demos__/FormAsyncFields.zh-CN.tsx"></demo>

### 禁用、只读与异步确认

在 `beforeCommit` 异步保存期间切换失败、重置、禁用或只读，观察草稿是否提交或被取消。

<demo src="__demos__/FormPresentationState.zh-CN.tsx"></demo>

### 异步校验的返回顺序

先输入一个非 `admin` 的用户名并发起校验，再输入 `admin` 发起第二次校验。先返回最新结果，再返回最早结果，迟到的错误不会覆盖已通过的状态。

<demo src="__demos__/FormAsyncRace.zh-CN.tsx"></demo>

### 日期范围的跨页边界

比较日期、月份和年份范围的禁用边界，禁用项不能作为端点但范围可以跨过它们。

<demo src="__demos__/FormFieldRangeBoundaries.zh-CN.tsx"></demo>

### 异步提交的输入归属

原生异步提交等待期间修改输入，旧结果返回时不会触发提交事件；重新提交最新输入后才会正常通知。

<demo src="__demos__/FormSubmitInputs.zh-CN.tsx"></demo>

### 动态字段与重置初值

同一个表单项分别记录各字段的重置值。编辑弹层打开时，聚焦绑定按钮并按 Enter，可切换字段并取消当前草稿。

<demo src="__demos__/FormFieldIdentity.zh-CN.tsx"></demo>

## 业务流程

### 巡检任务完整流程

先提交空表单查看校验。填写任务并预览后，可以模拟本地保存失败并重试。保存成功后才会生成记录。

<demo src="__demos__/InspectionTaskWorkflow.zh-CN.tsx"></demo>

## 更多示例

### 默认综合表单

<demo src="__demos__/FormDemo.zh-CN.tsx"></demo>

### 复杂字段与错误定位

<demo src="__demos__/FieldScroll.zh-CN.tsx"></demo>

### 一个标签下的多个控件

先点击单个字段的标签聚焦输入框。添加电话号码后，共用可见标签为组合命名，各控件有独立名称。

<demo src="__demos__/FormNamedGroup.zh-CN.tsx"></demo>

### 滑块标签和外部帮助文案

点击可见标签可以聚焦滑块。点击单独区域中的帮助文案不会聚焦滑块。

<demo src="__demos__/FormPortalSliderLabel.zh-CN.tsx"></demo>

### 重试字段校验

<demo src="__demos__/RetryFieldValidation.zh-CN.tsx"></demo>

### 保存草稿与重置初值

<demo src="__demos__/ResetEditors.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的说明

<demo src="__demos__/ShadowEditorDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的选项说明

<demo src="__demos__/ShadowChoiceDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的 InputTag 搜索反馈

<demo src="__demos__/ShadowInputTagDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的穿梭框反馈

<demo src="__demos__/ShadowTransferDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的提及反馈

<demo src="__demos__/ShadowMentionDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的级联选择错误提示

直接编辑时，表单提示关联到字段。弹层编辑时，弹层内的搜索框也可读到本地提示。

<demo src="__demos__/ShadowCascaderDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的树选择反馈

对话框和搜索框都可读取表单提示，树节点保留各自的名称。

<demo src="__demos__/ShadowTreeSelectDescription.zh-CN.tsx"></demo>

### 跨 Shadow DOM 的颜色选择反馈

<demo src="__demos__/ShadowColorDescription.zh-CN.tsx"></demo>

### 编辑模式继承

切换表单的编辑模式。第一个字段继承表单配置，第二个字段始终直接编辑。确认第一个字段后，模型才会更新。

<demo src="__demos__/FormDeferredInheritance.zh-CN.tsx"></demo>

### 异步提交规则切换

<demo src="__demos__/AsyncSubmission.zh-CN.tsx"></demo>

### 隐藏后恢复校验

<demo src="__demos__/ActivityValidation.zh-CN.tsx"></demo>
