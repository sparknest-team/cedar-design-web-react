## 时间线 API

从 `@cedar-design/ui-react/timeline` 导入 `Timeline`、`TimelineItem`（或使用 `Timeline.Item`），从 `@cedar-design/ui-react/timeline/style` 导入样式。

### Timeline 属性

`Timeline` 根容器同时支持透传原生 `HTMLAttributes<HTMLDivElement>` 属性。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | 设置时间线为纵向或横向排列。 |
| `mode` | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` | `'left'` | 设置内容在轴线一侧或两侧交替显示（`TimelineMode`）。 |
| `reverse` | `boolean` | `false` | 是否反转时间线的视觉顺序（影响末尾节点连接线隐藏计算）。 |
| `labelPosition` | `'same' \| 'relative'` | `'same'` | 标签位置，可选与内容同侧（`'same'`）或位于轴线相对侧（`'relative'`，`TimelineLabelPosition`）。 |
| `pending` | `boolean \| string` | `false` | 是否在末尾追加虚线连接的待处理节点；传入字符串时作为该节点的默认显示文本。 |

### Timeline 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 时间线节点列表，通常传入 `Timeline.Item`（`TimelineItem`），支持穿透 `Fragment` 统计节点顺序。 |
| `pendingContent` | `ReactNode` | 自定义待处理节点的内容；传入有效节点时会自动追加待处理节点，并优先于 `pending` 字符串展示。 |
| `dot` | `ReactNode` | 自定义待处理节点的圆点图标，替换默认的等待加载图标。 |

### Timeline 实例引用

`Timeline` 的 `ref`（`TimelineInstance`）转发至根容器 `HTMLDivElement`（`role="list"`）。

### Timeline.Item 属性

`Timeline.Item`（别名 `TimelineItem`）同时支持透传原生 `HTMLAttributes<HTMLDivElement>` 属性。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `dotColor` | `string` | `-` | 自定义节点圆点颜色（`dotType` 为 `'solid'` 时作用于背景色，为 `'hollow'` 时作用于边框色）。 |
| `dotType` | `'solid' \| 'hollow'` | `'solid'` | 节点圆点形状，可选实心或空心（`TimelineDotType`）。 |
| `lineColor` | `string` | `-` | 自定义当前节点连接线颜色。 |
| `lineType` | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` | 当前节点连接线线型（`TimelineLineType`）。 |
| `contentPlacement` | `'left' \| 'right' \| 'top' \| 'bottom'` | `-` | 在 `mode="alternate"` 交替模式下覆盖当前节点内容所在方向；纵向时间线可选 `'left'` 或 `'right'`，横向时间线可选 `'top'` 或 `'bottom'`（`TimelineItemContentPlacement`）。 |

### Timeline.Item 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 时间线节点的事件主体内容。 |
| `label` | `ReactNode` | 节点的时间戳或简短标签说明。 |
| `dot` | `ReactNode` | 自定义当前节点的圆点节点，传入有效内容时替换默认圆点。 |

### Timeline.Item 实例引用

`Timeline.Item` 的 `ref`（`TimelineItemInstance`）转发至节点根元素 `HTMLDivElement`（`role="listitem"`）。
