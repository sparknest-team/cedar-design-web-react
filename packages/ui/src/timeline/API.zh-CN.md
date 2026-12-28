## API

从 `@cedar-design/ui-react/timeline` 导入 `Timeline`、`TimelineItem`（或使用 `Timeline.Item`），从 `@cedar-design/ui-react/timeline/style` 导入样式。

### Timeline Props

`Timeline` 根容器同时支持透传原生 `HTMLAttributes<HTMLDivElement>` 属性。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `orientation` | 设置时间线为纵向或横向排列。 | `'vertical' \| 'horizontal'` | `'vertical'` |
| `mode` | 设置内容在轴线一侧或两侧交替显示（`TimelineMode`）。 | `'left' \| 'right' \| 'top' \| 'bottom' \| 'alternate'` | `'left'` |
| `reverse` | 是否反转时间线的视觉顺序（影响末尾节点连接线隐藏计算）。 | `boolean` | `false` |
| `labelPosition` | 标签位置，可选与内容同侧（`'same'`）或位于轴线相对侧（`'relative'`，`TimelineLabelPosition`）。 | `'same' \| 'relative'` | `'same'` |
| `pending` | 是否在末尾追加虚线连接的待处理节点；传入字符串时作为该节点的默认显示文本。 | `boolean \| string` | `false` |

### Timeline Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 时间线节点列表，通常传入 `Timeline.Item`（`TimelineItem`），支持穿透 `Fragment` 统计节点顺序。 |
| `pendingContent` | `ReactNode` | 自定义待处理节点的内容；传入有效节点时会自动追加待处理节点，并优先于 `pending` 字符串展示。 |
| `dot` | `ReactNode` | 自定义待处理节点的圆点图标，替换默认的等待加载图标。 |

### Timeline Methods

`Timeline` 的 `ref`（`TimelineInstance`）转发至根容器 `HTMLDivElement`（`role="list"`）。

### TimelineItem Props

`Timeline.Item`（别名 `TimelineItem`）同时支持透传原生 `HTMLAttributes<HTMLDivElement>` 属性。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `dotColor` | 自定义节点圆点颜色（`dotType` 为 `'solid'` 时作用于背景色，为 `'hollow'` 时作用于边框色）。 | `string` | `-` |
| `dotType` | 节点圆点形状，可选实心或空心（`TimelineDotType`）。 | `'solid' \| 'hollow'` | `'solid'` |
| `lineColor` | 自定义当前节点连接线颜色。 | `string` | `-` |
| `lineType` | 当前节点连接线线型（`TimelineLineType`）。 | `'solid' \| 'dashed' \| 'dotted'` | `'solid'` |
| `contentPlacement` | 在 `mode="alternate"` 交替模式下覆盖当前节点内容所在方向；纵向时间线可选 `'left'` 或 `'right'`，横向时间线可选 `'top'` 或 `'bottom'`（`TimelineItemContentPlacement`）。 | `'left' \| 'right' \| 'top' \| 'bottom'` | `-` |

### TimelineItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 时间线节点的事件主体内容。 |
| `label` | `ReactNode` | 节点的时间戳或简短标签说明。 |
| `dot` | `ReactNode` | 自定义当前节点的圆点节点，传入有效内容时替换默认圆点。 |

### TimelineItem Methods

`Timeline.Item` 的 `ref`（`TimelineItemInstance`）转发至节点根元素 `HTMLDivElement`（`role="listitem"`）。

## Types

```ts
import {
  TimelineItem,
  Timeline,
  type TimelineDotType,
  type TimelineInstance,
  type TimelineItemContentPlacement,
  type TimelineItemInstance,
  type TimelineItemProps,
  type TimelineItemSlots,
  type TimelineLabelPosition,
  type TimelineLineType,
  type TimelineMode,
  type TimelineProps,
  type TimelineSlots,
} from '@cedar-design/ui-react'
```

```ts
export type TimelineItemContentPlacement = "left" | "right" | "top" | "bottom"
export type TimelineMode = TimelineItemContentPlacement | "alternate"
export type TimelineLabelPosition = "relative" | "same"
export type TimelineDotType = "hollow" | "solid"
export type TimelineLineType = "solid" | "dashed" | "dotted"
export type TimelineInstance = HTMLDivElement
export type TimelineItemInstance = HTMLDivElement
```

## 阅读方向与键盘交互

`Timeline` 自动继承外层容器的阅读方向（`dir`）；在横向时间线（`orientation="horizontal"`）下，节点与连接线按当前 LTR / RTL 阅读方向依次排布。`reverse` 独立控制视觉顺序的反转，切换阅读方向不会修改节点数据，也不会自动改变 `reverse` 状态。

纵向时间线下显式指定的 `mode="left"` / `mode="right"` 以及子项 `contentPlacement` 的物理左右侧保持原意；`mode="alternate"` 继续在轴线两侧交替排布。节点 `label` 与自定义 `children` 内容正常继承当前文本阅读方向。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-timeline-alternate-horizontal-min-height` | `var(--c-size-50)` | `min-height` |
| `--c-timeline-content-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-timeline-dot-background-color` | `var(--c-primary-6)` | `background-color`, `border`, `color` |
| `--c-timeline-dot-background-color-hollow` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-timeline-dot-border-radius` | `50%` | `border-radius` |
| `--c-timeline-dot-border-width-hollow` | `var(--c-border-width-2)` | `border` |
| `--c-timeline-dot-width` | `var(--c-sys-space-3)` | `bottom`, `height`, `inset-inline-start`, `left`, `margin-left`, `margin-top`, `padding-bottom`, `padding-left`, `padding-right`, `padding-top`, `top`, `width` |
| `--c-timeline-content-font-size` | `var(--c-sys-font-size-md)` | `bottom`, `font-size`, `height`, `line-height`, `top` |
| `--c-timeline-label-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-timeline-horizontal-dot-content-height` | `var(--c-sys-space-3)` | `height`, `line-height` |
| `--c-timeline-horizontal-margin-content-spacing` | `var(--c-sys-space-6)` | `margin-bottom`, `margin-top`, `padding-bottom`, `padding-top` |
| `--c-timeline-horizontal-margin-line-left` | `var(--c-sys-space-3)` | `inset-inline-start` |
| `--c-timeline-horizontal-margin-line-right` | `var(--c-sys-space-2)` | `inset-inline-end` |
| `--c-timeline-item-min-height` | `78px` | `min-height` |
| `--c-timeline-label-relative-horizontal-margin` | `var(--c-size-13)` | `margin-bottom`, `margin-top` |
| `--c-timeline-label-relative-margin` | `var(--c-size-25)` | `margin-left`, `margin-right` |
| `--c-timeline-label-relative-max-width` | `var(--c-size-25)` | `max-width` |
| `--c-timeline-label-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-timeline-line-background-color` | `var(--c-color-neutral-3)` | `border-color` |
| `--c-timeline-size-line-width` | `var(--c-sys-border-width)` | `border-left-width`, `border-top-width`, `height`, `width` |
| `--c-timeline-vertical-margin-content-bottom` | `var(--c-sys-space-2)` | `margin-bottom` |
| `--c-timeline-vertical-margin-content-left` | `var(--c-sys-space-6)` | `margin-left`, `margin-right`, `padding-left`, `padding-right` |
| `--c-timeline-vertical-margin-line-bottom` | `var(--c-sys-space-2)` | `bottom` |
| `--c-timeline-vertical-margin-line-top` | `var(--c-sys-space-2)` | `top` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-timeline-content-text-color: var(--c-sys-color-content-primary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
