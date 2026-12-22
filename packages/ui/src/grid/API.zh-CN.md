## API

从 `@cedar-design/ui-react/grid` 导入 `Grid`、`GridItem` 及响应式类型，从 `@cedar-design/ui-react/grid/style` 导入样式。

响应式断点对象（支持 `xs`、`sm`、`md`、`lg`、`xl`、`xxl`）按组件所挂载文档的视口宽度计算，采用当前视口匹配且有配置的最高断点；各断点最小视口宽度依次为 `0`、`576`、`768`、`992`、`1200` 和 `1600px`。

### Grid Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `cols` | 网格总列数，支持数字或响应式断点对象。 | `number \| ResponsiveValue` | `24` |
| `colGap` | 列与列之间的水平像素间距，支持数字或响应式断点对象。 | `number \| ResponsiveValue` | `0` |
| `rowGap` | 行与行之间的垂直像素间距，支持数字或响应式断点对象。 | `number \| ResponsiveValue` | `0` |
| `collapsed` | 是否开启折叠布局，按展示顺序将可见子项限制在 `collapsedRows` 指定的行数内；折叠布局会自动为后缀项（`suffix`）预留空间。 | `boolean` | `false` |
| `collapsedRows` | `collapsed={true}` 时保留显示的网格行数。 | `number` | `1` |

### Grid Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `Grid.Item`（`GridItem`）子项节点列表。 |

### Grid Methods

`ref`（类型 `GridInstance`，即 `HTMLDivElement`）指向网格容器根 `div` 元素。

### GridItem Props

可通过 `Grid.Item` 或 `GridItem` 声明单个网格子项。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `span` | 子项占用的列跨度，支持数字或响应式断点对象；跨度为 `0` 时隐藏该子项。 | `number \| ResponsiveValue` | `1` |
| `offset` | 子项起始侧偏移的列数，支持数字或响应式断点对象。 | `number \| ResponsiveValue` | `0` |
| `suffix` | 是否作为后缀项固定排布在最后可见行的末尾。 | `boolean` | `false` |

### GridItem Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { overflow: boolean }) => ReactNode)` | 网格子项内容；传入渲染函数时接收 `{ overflow }`，可用于判断当前折叠布局是否隐藏了部分子项。 |

### GridItem Methods

`ref`（类型 `GridItemInstance`，即 `HTMLDivElement`）指向网格子项根 `div` 元素。

## Types

```ts
import {
  GridItem,
  Grid,
  type GridInstance,
  type GridItemData,
  type GridItemInstance,
  type GridItemProps,
  type GridProps,
  type ResponsiveValue,
} from '@cedar-design/ui-react'
```

```ts
export type GridInstance = HTMLDivElement
export type GridItemInstance = HTMLDivElement
export type ResponsiveValue = Partial<Record<Breakpoint, number>>
```

## 数值和折叠预算

数值输入必须为有限数（`Number.isFinite`）。有限数值遵循取整与归零规则：`cols` 向下取整且至少为 `1`，`collapsedRows` 向下取整且至少为 `1`，负间距（`colGap`、`rowGap`）与负 `offset` 归零，`span` 为非正数时隐藏对应子项。非有限数值或非法输入会回退到各属性默认值：`cols = 24`、`collapsedRows = 1`、`span = 1`，间距及 `offset` 回退为 `0`。响应式断点对象仅接受 `xs`、`sm`、`md`、`lg`、`xl`、`xxl` 六个断点并保留其中的有效有限数值字段，`undefined` 视为未设置；开发环境下会对非法属性值输出运行时校验警告。

折叠预算（`collapsed`）严格按子项在 JSX / DOM 中的实际顺序计算，`suffix` 后缀项可位于开头、中间或末尾，组件不会为计算预算而移动内容节点。每个 `suffix` 项固定排布在所在行的逻辑末端，因此其后的普通子项可能会换行。普通子项保留在预算内能容纳的连续前缀，而所有 `suffix` 项始终保留可见；若 `suffix` 项自身已超出 `collapsedRows` 行数预算，保留全部后缀项优先于限制总行数。视觉网格排布不会改变实际 DOM 顺序、键盘焦点顺序或辅助技术阅读顺序。

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
