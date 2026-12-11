## ProgressGroup API

从 `@cedar-design/ui-react/progress-group` 导入 `ProgressGroup`、`ProgressGroupProps`、`ProgressGroupItem` 和 `ProgressGroupInstance`。样式入口为 `@cedar-design/ui-react/progress-group/style`。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `items` | `readonly ProgressGroupItem[]` | `[]` | 分段数据列表。每项可设置 `label`、`value`、`color`、`icon`、`slot`、`class` 和 `tip`。逐段绘制裁切在 `max` 容量内，而图例与说明保留每项的逻辑值 |
| `max` | `number` | `100` | 总容量上限（非有限正数时回退为 `100`） |
| `mode` | `'line' \| 'circle'` | `'line'` | 展示模式，支持条形或圆环 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 条形模式（`mode="line"`）下的排列方向 |
| `size` | `ComponentSize` | `'md'` | 进度组尺寸 |
| `circleSize` | `number \| string` | `120` | 圆环模式下的直径 |
| `strokeWidth` | `number` | `8` | 圆环描边宽度（有效范围裁切在 `1`–`48`） |
| `color` | `string` | `-` | 组的默认颜色；每项自身的 `color` 可覆盖组的默认颜色 |
| `showText` | `boolean` | `false` | 是否显示总量汇总文本，汇总展示百分比上限为 `100` |
| `tooltip` | `boolean` | `true` | 悬停或聚焦可见分段时是否展示提示，按 `Escape` 可关闭当前提示 |
| `ariaLabel` | `string` | `-` | 为进度组根容器（`role="group"`）提供可访问名称；也可透传原生 `aria-label` 或 `aria-labelledby`。各分段使用对应项的 `label` |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderText` | `(scope: { percent: number; value: number; max: number }) => ReactNode` | 自定义总量显示内容。接收 `percent`、`value` 和 `max`，其中展示百分比 `percent` 上限为 `100` |
| `renderTooltip` | `(scope: { item: VisibleSegment; index: number; percent: number }) => ReactNode` | 自定义分段提示内容。接收 `item`、`index` 和 `percent`，其中 `item` 除标准化字段外还包含 `displayPercent` 和 `offset` |
| `slots` | `Readonly<Record<string, ((scope: { item: NormalizedItem; index: number; percent: number }) => ReactNode) \| undefined>>` | 为整个图例项或其 `-leading`、`-label`、`-trailing` 部分提供渲染函数。默认使用 `item` 作为项名称，也可通过对应项的 `slot` 字段自定义名称 |

### 实例引用

`ref`（类型 `ProgressGroupInstance`）指向根 `HTMLDivElement`。
