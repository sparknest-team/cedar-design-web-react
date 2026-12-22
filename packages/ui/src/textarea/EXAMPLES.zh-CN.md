Textarea 是用于多行纯文本编辑的基础表单控件，适合评论、反馈和说明等较长内容。

默认长度按 UTF-16 码元计算（emoji 通常占 2）；默认截断不会拆开有效的代理对，边界不足时舍去整个字符。若需按用户感知字符（字素簇）计数和裁剪，请配套提供 `wordLength` 与 `wordSlice`；自定义裁剪结果由业务负责。

## 基础示例

### 基础用法与值模型

`value` 与 `onValueChange` 用于受控值；`defaultValue` 只提供非受控初始值。

`modelModifiers={{ trim: true }}` 在输入更新时通过 `onValueChange` 提供去除首尾空白后的文本，`onInput` 仍可读取经过长度归一化的原始输入。非受控输入可在编辑时保留空白，提交时归一化本地显示；受控显示始终由父组件传入的最终值决定，`onCommit` 表示失焦或清空时的提交。

- 默认使用 `outline` 外观，`clearable` 默认关闭。
- `onInput` 与 `onValueChange` 表示实时编辑，`onCommit` 在失焦值变化或清空时提交；Enter 保持换行语义。
- `autoSize` 开启后由内容决定高度，并覆盖 `rows` 与手动 `resize` 的视觉结果。
- Form/FormItem 负责业务校验规则和消息，Textarea 只提供事件信号和错误视觉状态。

<demo src="./__demos__/TextareaDemo.zh-CN.tsx"></demo>

## 外观与状态

### 状态与外观

支持 `filled`、`outline`、`standard` 三种外观和 `xs`、`sm`、`md`、`lg`、`xl` 五种尺寸。

<demo src="./__demos__/TextareaStatus.zh-CN.tsx"></demo>

### 外观组合

适用于备注、说明等多行输入。调整变体、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

两端计数器均在外侧，使用 `--c-textarea-counter-margin-top` 控制顶部间距，避免覆盖文本。

<demo src="./__demos__/TextareaAppearance.zh-CN.tsx"></demo>

## 内容与展示

### 字数限制

数字形式会在用户编辑时截断；`errorOnly: true` 会保留超长内容并显示错误状态。外部受控值不会仅因超长而被组件反向改写。

多行输入继承来源 `dir`，文字默认按阅读起点对齐，计数按阅读终点排列。切换方向保留原生编辑器、焦点与选区，不交换原生光标或换行键。

<demo src="./__demos__/TextareaLengthModes.zh-CN.tsx"></demo>

`maxLength` 为有限非负数或 `{ length, errorOnly? }`，`0` 表示不限。对象的 `length` 同样须为有限非负数，`errorOnly` 为可选布尔值；非法值按不限长度回退。默认截断按 UTF-16 码元计算；自定义计数与裁剪请配套提供 `wordLength` 与 `wordSlice`。

### 原生属性与无障碍

直接传入 `name`、`inputMode`、`aria-describedby` 等原生属性。组件管理的值、禁用、只读、行数、长度、核心事件和错误态具有更高优先级。

使用输入法组合文字时保留正在输入的文本，组合完成前外部受控更新不替换这段文本。组合结束后再按格式化和受控接受规则处理；旧输入的排队回填不会改写后续编辑或组合的文本与光标。长度限制和 `modelModifiers` 按组合结束后的输入/提交时机处理。

<demo src="./__demos__/ParcelNumbersDemo.zh-CN.tsx"></demo>

## 自定义与插槽

### 前缀、后缀和清除图标

<demo src="./__demos__/TextareaSlotsDemo.zh-CN.tsx"></demo>

自定义 `renderClearIcon` 会收到 `{ clear, buttonProps }`。自定义交互元素需要保留可访问名称和键盘操作。

## 交互与控制

### 交互状态切换

适用于备注、说明等多行输入。调整禁用、只读、错误反馈，用相同数据观察变化。控制区始终可用，可以随时恢复编辑；错误外观本身不会触发表单校验。

编辑方式依次取字段、FormItem、Form 的 `editMode`，默认 `direct`。弹出编辑时，确认保存草稿，取消保留原值。

FormItem 先校验候选值，失败时保持编辑；通过后再执行 `beforeCommit` 审批。

`open`、`defaultOpen`、`onOpenChange` 控制和通知编辑层开关；`renderRead(value, text)` 定制纯阅读内容。集中示例见 Form。

统一光标色通过 `--c-field-caret-color` 设置（默认 `currentColor`）；本组件可用 `--c-textarea-caret-color` 单独覆盖，默认 `var(--c-field-caret-color)`。

<demo src="./__demos__/TextareaInteractionStates.zh-CN.tsx"></demo>

### 行数、自动高度与手动调整

`rows` 使用原生可见行数，仍受 min-height Token 约束语义。Cedar 默认允许纵向拖动；开启 `autoSize` 后关闭手动调整，并可使用 `minRows`、`maxRows` 约束高度。

在 Form/FormItem 内未显式设置时，`size`、`disabled`、`readOnly` 和 `status` 会继承表单状态；组件本地传入的值优先。

自动高度按实际盒模型换算，padding 和上下边框只计入一次。显式 `minRows / maxRows` 优先于主题默认最小高度，达到行数上限后内部滚动；关闭自动高度后恢复原生高度和平台默认 `resize`。示例并列比较两种盒模型，可填入六行并切换上限。

<demo src="./__demos__/TextareaAutoSizeModes.zh-CN.tsx"></demo>

### 事件语义

实时输入会触发 `onInput`、`onValueChange` 与 `onChange`；IME 组合完成后处理一次；失焦或确认保存时触发 `onCommit`。清空会依次触发 `onClear`、输入与值更新以及 `onCommit`，后续失焦不重复提交。

<demo src="./__demos__/HandoverNotesDemo.zh-CN.tsx"></demo>

### 主体与事件契约

输入时依次触发 `onInput` 与 `onValueChange`；清空时依次触发 `onClear`、`onInput`、`onValueChange` 与 `onCommit`，各通知一次。只读、禁用和组合输入期间禁止清空。受控更新未采纳提议值时会自动恢复原生内容与光标位置。

<demo src="./__demos__/TextareaEventLog.zh-CN.tsx"></demo>

## 值模型与交互

### 动态清空策略

`emptyValue` 或其工厂函数变化会用于下一次清空；`emptyValues` 变化只重新解释当前显示值，不主动改写受控模型。直接模式清空即回写，延迟模式清空草稿后仍需确认。

<demo src="./__demos__/TextareaEmptyValues.zh-CN.tsx"></demo>
