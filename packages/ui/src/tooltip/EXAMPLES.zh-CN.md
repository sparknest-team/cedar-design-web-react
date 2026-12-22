用于补充说明按钮、图标或被截断的文字。默认同时响应鼠标悬停和键盘聚焦；需要承载可操作内容时使用 Popover。

## 基础示例

### 基础用法

<demo src="./__demos__/TooltipBasics.zh-CN.tsx"></demo>

## 外观与状态

### 主题色与自定义颜色

`status` 表示主题意图；`color` 和 `textColor` 覆盖背景色与文字色。

<demo src="./__demos__/TooltipStatus.zh-CN.tsx"></demo>

使用 `color` 定制背景、`size="xs"` 选择最小尺寸；不提供 `backgroundColor` 或布尔 `xs` 属性。

弹层通过 Portal 挂载到外部容器时，CSS 变量需放在实际浮层的作用域中（例如通过 `popupStyle`）；触发按钮上的变量不会自动继承到外部浮层。

<demo src="./__demos__/TooltipCustomColors.zh-CN.tsx"></demo>

### 外观配置对比

选择一个对比维度后，同屏展示它的全部可选值；其余配置和内容保持一致。可切换其他配置检查组合效果。

<details>
<summary>配置说明与使用限制</summary>

#### 尺寸

Tooltip 只实现 `md` 和 `xs` 两档，默认 `md`。

#### 外观组合

适用于悬浮时的补充说明。调整状态、尺寸，用相同数据观察变化。内容保持一致，便于比较不同设置的实际效果。

</details>

<demo src="./__demos__/TooltipAppearance.zh-CN.tsx"></demo>

## 布局与排列

### 位置

<demo src="./__demos__/TooltipPlacement.zh-CN.tsx"></demo>

## 内容与展示

### 指令与文本溢出

使用 `useTooltip` 可将提示绑定到已有触发元素：支持悬停与聚焦，鼠标可移入提示内容，按 Escape 关闭当前最上层提示，多个 `useTooltip` 实例可与普通 `Tooltip` 组件同时使用。传入 `{ ellipsis: true }` 时会自动附加单行省略类名，纯文本仅在实际横向或纵向溢出时才显示完整文本提示。

<demo src="./__demos__/TooltipExistingReference.zh-CN.tsx"></demo>
<demo src="./__demos__/TooltipDemo.zh-CN.tsx"></demo>
