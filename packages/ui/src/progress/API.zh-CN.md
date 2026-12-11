## Progress API

从 `@cedar-design/ui-react/progress` 导入 `Progress`、`ProgressProps` 和 `ProgressInstance`。样式入口为 `@cedar-design/ui-react/progress/style`。

### 范围与显示

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `percent` | `number \| string` | `0` | 当前进度百分比。接收数字或纯数值字符串并规范到 `0`–`100`，非法值按 `0` 处理。 |
| `mode` | `'line' \| 'circle'` | `'line'` | 进度条形态：线形（`line`）或环形（`circle`）。 |
| `size` | `ProgressSize` | `-` | 尺寸预设或 CSS 长度（未设置时继承全局配置）。自定义尺寸在线形模式控制轨道厚度，在圆形模式控制外径直径。 |
| `strokeWidth` | `number \| string` | `-` | 显式覆盖进度线条或圆环的笔画粗细。 |
| `steps` | `number` | `0` | 线形确定进度下的条形分段数量（`0`–`1000` 向下取整，`0` 表示连续条形）。 |
| `animation` | `boolean` | `false` | 线形确定进度条是否启用流光动画效果。 |
| `indeterminate` | `boolean` | `false` | 是否为不确定进度模式；不确定进度不报告当前百分比（省略 `aria-valuenow` 并标记 `aria-busy`）。 |
| `status` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger' \| 'info'` | `'default'` | 进度语义状态；确定进度达到 `100` 且 `status` 为 `'default'` 时自动显示为成功状态（`'success'`）。 |
| `rotate` | `number` | `0` | 环形进度条起点的额外旋转角度（单位为度）。 |

### 配色与无障碍名称

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `color` | `string \| Record<string, string>` | `-` | 进度前景色，支持纯色字符串或渐变色标对象（如 `{ '0%': '...', '100%': '...' }`）。 |
| `track` | `boolean` | `true` | 是否显示背景轨道；设为 `false` 时轨道透明且不渲染缓冲层。 |
| `trackColor` | `string` | `-` | 自定义轨道背景色。 |
| `bufferColor` | `string \| Record<string, string>` | `-` | 线形进度条缓冲层颜色，支持纯色或渐变色标对象。 |
| `showText` | `boolean` | `true` | 是否显示进度文字区域。 |
| `textClass` | `string` | `-` | 进度文字节点的附加类名。 |
| `aria-label` | `string` | `-` | 为 `progressbar` 节点直接提供无障碍名称。 |
| `aria-labelledby` | `string` | `-` | 关联外部标题元素 ID，为 `progressbar` 提供无障碍名称。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `text` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | 自定义进度文本内容，优先级高于 `children`；传入渲染函数时接收规范化后的 `{ percent }`。 |
| `children` | `ReactNode \| ((scope: { percent: number }) => ReactNode)` | 自定义进度文本内容；传入渲染函数时接收规范化后的 `{ percent }`。 |

### 实例引用

`ref`（`ProgressInstance`）指向进度条根 `HTMLDivElement` 元素。
