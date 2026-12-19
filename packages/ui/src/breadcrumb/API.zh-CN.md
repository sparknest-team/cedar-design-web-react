## 面包屑 API

从 `@cedar-design/ui-react/breadcrumb` 导入 `Breadcrumb`、`BreadcrumbItem` 及相关类型，从 `@cedar-design/ui-react/breadcrumb/style` 导入样式。

### Breadcrumb 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `routes` | `BreadcrumbRoute[]` | - | 传入包含 `label`、`path` 及可选下拉子项 `children` 的路由对象数组；未传时可直接通过 `children` 编写 `Breadcrumb.Item`。默认最后一项标记为当前页（`aria-current="page"`）。 |
| `maxCount` | `number` | `0` | 最大直接展示项数（非负整数）；超出时自动折叠中间路径项，`0` 表示不折叠。 |

### Breadcrumb 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 子级 `Breadcrumb.Item`（`BreadcrumbItem`）节点列表。 |
| `separator` | `ReactNode`，默认 `'/'` | 全局路径分隔符内容，子项可单独覆盖。 |
| `itemRender` | `(scope: { route: BreadcrumbRoute; routes: BreadcrumbRoute[]; paths: string[] }) => ReactNode` | 使用 `routes` 配置时自定义每一项路径或链接的渲染函数。 |
| `moreIcon` | `(scope: BreadcrumbMoreIconSlotProps) => ReactNode` | 中间项被折叠时的自定义省略图标渲染函数，参数包含 `{ omittedItems, count, start, end }`。 |

### Breadcrumb 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | 选择某项路由下拉菜单中的条目时触发，`route` 包含原始的 `label` 与 `path`。 |

### Breadcrumb 实例引用

`ref`（类型 `BreadcrumbInstance`，即 `HTMLDivElement`）指向面包屑根 `div` 元素。

### BreadcrumbItem 属性

可通过 `Breadcrumb.Item` 或 `BreadcrumbItem` 使用。当同一项同时配置了链接 `href` 和下拉菜单时，组件会渲染独立的下拉菜单按钮。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `href` | `string` | - | 导航链接地址；提供后主体渲染为原生 `a` 元素。 |
| `index` | `number` | - | 显式覆盖当前项在面包屑中的位置索引。 |
| `droplist` | `BreadcrumbRoute[]` | - | 当前面包屑项关联的下拉路由选项列表。 |
| `dropdownProps` | `Omit<MenuProps, 'children' \| 'content'>` | - | 透传给下拉 `Menu` 组件的配置项。 |

### BreadcrumbItem 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 面包屑项显示内容。 |
| `separator` | `ReactNode` | 覆盖当前项对应的分隔符内容。 |
| `dropdownContent` | `ReactNode` | 自定义下拉菜单面板内容（可替代 `droplist`）。 |

### BreadcrumbItem 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(route: BreadcrumbRoute, event: MouseEvent<HTMLElement>) => void` | 从当前项的 `droplist` 下拉菜单中选择路由条目时触发。 |
| `onClick` | `(event: MouseEvent<HTMLElement>) => void` | 点击当前面包屑项主体（非折叠省略项）时触发。 |

### BreadcrumbItem 实例引用

`ref`（类型 `BreadcrumbItemInstance`，即 `HTMLElement`）指向当前项实际渲染的原生 `a`、`button` 或 `div` 元素。
