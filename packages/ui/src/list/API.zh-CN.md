## 列表 API

从 `@cedar-design/ui-react/list` 导入 `List`、`ListItem` 及虚拟列表相关类型，从 `@cedar-design/ui-react/list/style` 导入样式。

### List 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `data` | `readonly T[]` | - | 数据源数组，配合 `renderItem` 渲染列表行；同时传入 `children` 子项时以 `children` 优先。 |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | 列表内边距与字号密度尺寸。 |
| `bordered` | `boolean` | `true` | 是否显示列表外边框。 |
| `split` | `boolean` | `true` | 是否显示列表行之间的分隔线。 |
| `loading` | `boolean` | `false` | 是否显示加载状态并将列表标记为忙碌。 |
| `maxHeight` | `number \| string` | `0` | 限制列表滚动区域的最大高度（`0` 表示不限制）。 |
| `scrollbar` | `boolean \| ListScrollbarProps` | `true` | 自定义滚动条配置；传入 `false` 时使用浏览器原生滚动条。 |
| `virtualListProps` | `ListVirtualListProps<T>` | - | 为 `data` 数据行启用虚拟滚动视口，支持配置 `height`、`estimatedSize`、`fixedSize`、`threshold`、`buffer`、`itemKey` 和 `component`；当列表行可能发生顺序移动时，请通过 `itemKey` 提供稳定唯一键。 |

### List 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 直接传入 `List.Item`（`ListItem`）子项节点，优先级高于 `data` + `renderItem`。 |
| `renderItem` | `(scope: { item: T; index: number }) => ReactNode` | 使用 `data` 渲染每一行的回调函数。 |
| `header` | `ReactNode` | 自定义列表头部区域内容。 |
| `footer` | `ReactNode` | 自定义列表尾部区域内容。 |
| `empty` | `ReactNode` | 列表无数据时的自定义空状态节点。 |

### List 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | 列表滚动容器滚动时接收原生滚动事件。 |

### List 实例方法

通过 `ref`（类型 `ListInstance` / `ListExpose`）调用虚拟列表定位方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollIntoView` | `(options: { index?: number; key?: string \| number; align?: 'top' \| 'bottom' \| 'auto' }) => void` | 在启用 `virtualListProps` 的虚拟视口中按 `index` 或 `key` 滚动定位数据行。目标行位于视口外时会先按估算位置跳转滚动，待目标行实际挂载后再按真实行位置完成对齐校正。 |

### ListItem 渲染属性

可通过 `List.Item` 或 `ListItem` 声明列表行（`role="listitem"`）。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 列表行主体内容。 |
| `prefix` | `ReactNode` | 列表行起始侧前置内容。 |
| `suffix` | `ReactNode` | 列表行末尾侧后置内容。 |

### ListItem 实例引用

`ref`（类型 `ListItemInstance`，即 `HTMLDivElement`）指向单个列表行根 `div` 元素。
