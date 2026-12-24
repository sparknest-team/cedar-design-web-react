突出展示某个或某组数字、带描述的统计类数据。

## 基础示例

### 基础用法

通过 `title` 展示描述，通过 `value` 展示数值。`value` 支持数字、字符串或 `Date`。

<demo src="./__demos__/StatisticDemo.zh-CN.tsx"></demo>

## 内容与展示

### 等宽数字

开启 `tabularNums` 后，每个数字字符占用相同宽度，适合数值频繁变化或纵向对齐的场景。下面的数值始终保持四位，请观察右侧竖线：比例数字切换时竖线会左右跳动，等宽数字的竖线则保持稳定。

<demo src="./__demos__/StatisticTabular.zh-CN.tsx"></demo>

### 额外信息

通过 `extra`（支持字符串或 `ReactNode`）在数值下方展示补充说明。

<demo src="./__demos__/StatisticExtra.zh-CN.tsx"></demo>

### 数值动画

通过 `animation` 开启数值滚动动画，可用 `start` 控制播放时机，`valueFrom` 与 `animationDuration` 控制动画起点和过渡时长。`start` 为 `true` 时，动态开启 `animation` 或更改数字目标、`valueFrom`、`animationDuration` 会从当前配置的起点重播；仅改精度、分隔符等格式不会重播。

<demo src="./__demos__/animation.zh-CN.tsx"></demo>

### 倒计时

`CCountdown` 是独立组件，可嵌入 `CStatistic` 子节点中配合标题展示倒计时。

<demo src="../countdown/__demos__/CountdownStatistic.zh-CN.tsx"></demo>

## 自定义与插槽

### 前缀 / 后缀

通过 `prefix` / `suffix`（支持字符串或 `ReactNode`）为数值添加单位、货币符号或趋势图标。

<demo src="./__demos__/StatisticAffixes.zh-CN.tsx"></demo>

### 自定义数值

未传入 `value` 时，可通过 `children` 自定义数值内容，例如嵌入 `CCountTo` 实现滚动数字。

<demo src="./__demos__/StatisticCounter.zh-CN.tsx"></demo>
