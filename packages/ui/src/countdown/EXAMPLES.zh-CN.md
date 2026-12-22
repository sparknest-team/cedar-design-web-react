实时展示剩余时长，支持暂停、重置与毫秒精度。`time` 为剩余时长（毫秒）；若要对准某个时刻，传入 `deadline - Date.now()`。

Countdown 通过动画帧刷新业务剩余时间，不是视觉插值；CSS 动画时长或减少动效设置不会改变业务计时。暂停时冻结剩余时间并同步当前展示与渲染参数，不额外触发 `onChange`。若暂停时已到期但动画帧尚未执行，展示为零，恢复运行时触发一次 `onEnd`；卸载后的 `start` / `reset` 不再通知或调度。

## 基础示例

### 基础用法

自动开始倒计时，默认以 `HH:mm:ss` 显示剩余时间。

<demo src="./__demos__/CountdownBasic.zh-CN.tsx"></demo>

## 内容与展示

### 时间格式与自定义内容

比较单位格式、毫秒显示和自定义时间片段。使用各示例中的时间字段检查最终文本，而非把精度与启动控制混在一起。

<details>
<summary>配置说明与使用限制</summary>

#### 显示毫秒

通过 `S` / `SS` / `SSS` 展示毫秒。

#### 自定义格式

`format` 占位符为 `DD` / `HH` / `mm` / `ss` / `S`（`SS` / `SSS`）。未出现的高位会累加到下一级。

#### 自定义样式

`children` 渲染函数参数为 `timeData`，可按天、时、分、秒、毫秒分别渲染。

</details>

<demo src="./__demos__/CountdownFormats.zh-CN.tsx"></demo>

### 嵌入 Statistic

未传入 `value` 时，`Statistic` 可通过 `children` 嵌入 `Countdown`。

<demo src="./__demos__/CountdownStatistic.zh-CN.tsx"></demo>

## 交互与控制

### 手动控制

设置 `autoStart={false}`，通过实例方法 `start`、`pause`、`reset` 控制。倒计时结束时触发 `onEnd`。

暂停后仍可切换显示格式。再次倒计时可调用 `reset`，每轮结束只通知一次。

<demo src="./__demos__/CountdownDemo.zh-CN.tsx"></demo>
