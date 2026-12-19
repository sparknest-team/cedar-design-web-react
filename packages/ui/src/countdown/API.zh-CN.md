## Countdown API

从 `@cedar-design/ui-react/countdown` 导入 `Countdown`、`CountdownProps`、`CountdownInstance` 和 `CountdownTimeData`。样式入口为 `@cedar-design/ui-react/countdown/style`。

### Countdown 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `time` | `number \| string` | `0` | 剩余总时长（毫秒），接受非负数字或数值字符串。 |
| `format` | `string` | `'HH:mm:ss'` | 时间展示格式字符串，支持 `DD`、`HH`、`mm`、`ss` 以及 `S`、`SS`、`SSS`；省略较大单位时，其数值会自动折算计入下一个更小的单位。 |
| `autoStart` | `boolean` | `true` | 控制初始化及调用 `reset()` 重置后是否自动启动倒计时。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(time: CountdownTimeData) => ReactNode` | 自定义时间渲染函数，接收包含 `{ days, hours, minutes, seconds, milliseconds }` 的 `CountdownTimeData`（使用后替代内置 `format` 字符串渲染）。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onChange` | `(time: CountdownTimeData) => void` | 倒计时跳帧或重置更新时触发，接收当前拆分后的 `CountdownTimeData`。 |
| `onEnd` | `() => void` | 倒计时归零结束时触发。 |

### 实例方法

通过 `ref`（类型 `CountdownInstance` / `CountdownExpose`）调用以下计时控制方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `start` | `() => void` | 启动或继续倒计时。 |
| `pause` | `() => void` | 暂停倒计时并保留当前剩余毫秒数。 |
| `reset` | `() => void` | 按当前 `time` 重置剩余时间，并根据 `autoStart` 决定是否立即重新启动。 |
