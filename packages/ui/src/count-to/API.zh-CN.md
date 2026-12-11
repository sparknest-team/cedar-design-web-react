## CountTo API

从 `@cedar-design/ui-react/count-to` 导入 `CountTo`、`CountToProps` 和 `CountToInstance`。样式入口为 `@cedar-design/ui-react/count-to/style`。

### CountTo 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `from` | `number \| string` | `0` | 计数起始值，支持有限数字或数值字符串。 |
| `to` | `number \| string` | `0` | 计数目标值，支持有限数字或数值字符串。 |
| `duration` | `number \| string` | `2000` | 计数动画持续时长（毫秒），支持非负数字或数值字符串。 |
| `precision` | `number \| string` | `0` | 显示数值的小数保留精度（整数），采用向下取整（`floor`），支持负精度（如按十位、百位取整）。 |
| `autoStart` | `boolean` | `true` | 初始化以及调用 `reset()` 或变更 `from` / `to` / `duration` 重置后是否自动开始播放。 |
| `timingFunction` | `(progress: number) => number` | - | 自定义动画缓动函数，接收 `0–1` 的播放进度并返回映射进度。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(scope: { value: number }) => ReactNode` | 自定义数值渲染函数，接收按 `precision` 向下取整处理后的当前 `{ value }`。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onEnd` | `() => void` | 计数动画到达目标值时触发。 |

### 实例方法

通过 `ref`（类型 `CountToInstance` / `CountToExpose`）调用以下播放控制方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `start` | `() => void` | 启动或继续当前计数动画。 |
| `pause` | `() => void` | 暂停当前计数动画。 |
| `reset` | `() => void` | 将数值重置回 `from`，并根据当前 `autoStart` 配置决定是否立即重新播放。 |
