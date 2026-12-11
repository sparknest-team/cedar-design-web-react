## 网格 API

从 `@cedar-design/ui-react/grid` 导入 `Grid`、`GridItem` 及响应式类型，从 `@cedar-design/ui-react/grid/style` 导入样式。

响应式断点对象（支持 `xs`、`sm`、`md`、`lg`、`xl`、`xxl`）按组件所挂载文档的视口宽度计算，采用当前视口匹配且有配置的最高断点；各断点最小视口宽度依次为 `0`、`576`、`768`、`992`、`1200` 和 `1600px`。

### Grid 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `cols` | `number \| ResponsiveValue` | `24` | 网格总列数，支持数字或响应式断点对象。 |
| `colGap` | `number \| ResponsiveValue` | `0` | 列与列之间的水平像素间距，支持数字或响应式断点对象。 |
| `rowGap` | `number \| ResponsiveValue` | `0` | 行与行之间的垂直像素间距，支持数字或响应式断点对象。 |
| `collapsed` | `boolean` | `false` | 是否开启折叠布局，按展示顺序将可见子项限制在 `collapsedRows` 指定的行数内；折叠布局会自动为后缀项（`suffix`）预留空间。 |
| `collapsedRows` | `number` | `1` | `collapsed={true}` 时保留显示的网格行数。 |

### Grid 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | `Grid.Item`（`GridItem`）子项节点列表。 |

### Grid 实例引用

`ref`（类型 `GridInstance`，即 `HTMLDivElement`）指向网格容器根 `div` 元素。

### GridItem 属性

可通过 `Grid.Item` 或 `GridItem` 声明单个网格子项。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `span` | `number \| ResponsiveValue` | `1` | 子项占用的列跨度，支持数字或响应式断点对象；跨度为 `0` 时隐藏该子项。 |
| `offset` | `number \| ResponsiveValue` | `0` | 子项起始侧偏移的列数，支持数字或响应式断点对象。 |
| `suffix` | `boolean` | `false` | 是否作为后缀项固定排布在最后可见行的末尾。 |

### GridItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((scope: { overflow: boolean }) => ReactNode)` | 网格子项内容；传入渲染函数时接收 `{ overflow }`，可用于判断当前折叠布局是否隐藏了部分子项。 |

### GridItem 实例引用

`ref`（类型 `GridItemInstance`，即 `HTMLDivElement`）指向网格子项根 `div` 元素。
