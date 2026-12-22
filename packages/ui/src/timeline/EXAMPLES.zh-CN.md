按照时间顺序或倒序规则展示信息内容。

## 基础示例

### 基础用法

基本使用。

<demo src="./__demos__/TimelineDemo.zh-CN.tsx"></demo>

## 外观与状态

### 自定义轴线样式

通过 `lineType` 和 `lineColor` 自定义轴线样式。

<demo src="./__demos__/LineTypes.zh-CN.tsx"></demo>

## 布局与排列

### 时间线方向与标签

比较排列方向、顺序与标签位置；待完成状态和自定义节点不与布局混合。

<details>
<summary>配置说明与使用限制</summary>

#### 纵向时间轴

竖直方向的时间轴。

#### 横向时间轴

可以通过 `orientation` 设置展示横向时间轴。

#### 标签文本位置

通过 `labelPosition` 可以设置标签文本与正文同侧或相对放置。

</details>

<demo src="./__demos__/Layout.zh-CN.tsx"></demo>

## 内容与展示

### 幽灵节点

当任务状态正在发生、还在记录过程中时，可用 `pending` 或 `pendingContent` 表示当前待完成的时间节点，并通过 `dot` 属性定制其轴点图标。

<demo src="./__demos__/Pending.zh-CN.tsx"></demo>

### 时间轴展示类型

设置 `mode="alternate"` 时将会交替展示内容。可通过 `Timeline.Item` 的 `contentPlacement` 设置单项正文所在侧。

<demo src="./__demos__/Modes.zh-CN.tsx"></demo>

## 自定义与插槽

### 自定义节点内容

在节点中组合自定义图标与多行内容。

<demo src="./__demos__/Icons.zh-CN.tsx"></demo>

### 自定义节点

可以通过属性 `dotColor`、`dotType` 设置节点的颜色以及节点类型，也可通过 `dot` 直接传入自定义节点。

<demo src="./__demos__/Dots.zh-CN.tsx"></demo>

### 自定义标签

可以通过 `Timeline.Item` 的 `label` 属性传入自定义标签节点。

<demo src="./__demos__/Labels.zh-CN.tsx"></demo>
