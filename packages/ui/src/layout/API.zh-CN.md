## Layout API

从 `@cedar-design/ui-react/layout` 导入 `Layout`、`LayoutHeader`、`LayoutFooter`、`LayoutContent`、`LayoutSider` 及对应类型，从 `@cedar-design/ui-react/layout/style` 导入样式。

### Layout 属性

`Layout` 使用原生 `section` 组织页面区域，后代 `Sider` 会自动注册到最近的外层 `Layout`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `hasSider` | `boolean` | - | 在服务端渲染（SSR）HTML 中预设包含侧栏的横向弹性布局，或显式保留横向布局。 |
| `scrollable` | `boolean` | `false` | 启用后将该容器作为可独立滚动的键盘焦点区域（显式传入的 `tabIndex` 优先）。 |

### Layout 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 页面布局区域节点（`Header`、`Sider`、`Content`、`Footer` 或嵌套 `Layout`）。 |

### Layout 实例方法

通过 `ref`（类型 `LayoutInstance`）调用滚动方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollTo` | `((options: ScrollToOptions) => void) & ((x: number, y: number) => void)` | 滚动容器到目标位置，同时支持原生 `scrollTo(options)` 与 `scrollTo(x, y)` 两种签名。 |

### LayoutHeader 与 LayoutFooter 属性

可通过 `Layout.Header` / `LayoutHeader` 渲染 `<header>` 顶栏，通过 `Layout.Footer` / `LayoutFooter` 渲染 `<footer>` 底栏。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `bordered` | `boolean` | `false` | 是否显示区域边缘分隔线。 |

### LayoutHeader 与 LayoutFooter 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 顶栏或底栏内展示的内容。 |

### LayoutHeader 与 LayoutFooter 实例引用

`LayoutHeader` 的 `ref`（类型 `LayoutHeaderInstance`）与 `LayoutFooter` 的 `ref`（类型 `LayoutFooterInstance`）分别指向对应的原生 `<header>` 或 `<footer>`（`HTMLElement`）元素。

### LayoutContent 属性

可通过 `Layout.Content` 或 `LayoutContent` 渲染 `<main>` 主内容区域。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `scrollable` | `boolean` | `false` | 启用后将主内容区设为可独立滚动的键盘焦点区域（显式传入的 `tabIndex` 优先）。 |

### LayoutContent 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 主内容区域节点。 |

### LayoutContent 实例方法

通过 `ref`（类型 `LayoutContentInstance`）调用滚动方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollTo` | `((options: ScrollToOptions) => void) & ((x: number, y: number) => void)` | 滚动主内容区，支持 `scrollTo(options)` 与 `scrollTo(x, y)` 两种签名。 |

### LayoutSider 属性

可通过 `Layout.Sider` 或 `LayoutSider` 渲染侧边栏。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `width` | `number \| string` | `200` | 展开状态下的侧栏宽度（默认 `200px`，支持数字像素或 CSS 长度）。 |
| `collapsedWidth` | `number` | `48` | 折叠状态下的侧栏像素宽度；设为 `0` 时折叠后的侧栏内容会自动设为 `inert` 退出交互。 |
| `placement` | `'left' \| 'right'` | `'left'` | 侧栏摆放方位。 |
| `bordered` | `boolean` | `false` | 是否显示侧栏分隔边框。 |
| `collapseMode` | `'width' \| 'transform'` | `'width'` | 折叠呈现模式：`'width'` 模式直接收缩内容容器宽度，`'transform'` 模式保留展开时的内部内容宽度并通过位移隐藏。 |
| `resizeDirections` | `ResizeBoxDirection[]` | - | 指定允许拖拽调整宽度的方向手柄；展开状态下显示拖动手柄，且折叠后再次展开时会保留用户拖拽调整后的宽度。 |
| `collapsed` | `boolean` | - | 受控折叠状态；受控模式下请在 `onCollapsedChange` 或 `onCollapse` 中应用请求的状态。 |
| `defaultCollapsed` | `boolean` | `false` | 非受控初始折叠状态。 |
| `collapsible` | `boolean` | `false` | 是否启用折叠能力并展示内置折叠切换按钮。 |
| `hideTrigger` | `boolean` | `false` | 开启 `collapsible` 时是否隐藏内置折叠切换按钮。 |
| `reverseArrow` | `boolean` | `false` | 是否反转内置折叠切换按钮的箭头指向（适用于右侧栏等场景）。 |
| `breakpoint` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl'` | - | 响应式自动折叠断点，按侧栏自身所属文档的视口宽度测量计算。 |

### LayoutSider 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 侧栏内部导航或面板内容。 |
| `trigger` | `(collapsed: boolean) => ReactNode` | 自定义内置折叠切换按钮内部渲染内容的函数，接收当前 `collapsed` 布尔状态。 |

### LayoutSider 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onCollapsedChange` | `(collapsed: boolean) => void` | 请求切换折叠状态时触发。 |
| `onCollapse` | `(collapsed: boolean, reason: 'clickTrigger' \| 'responsive') => void` | 请求切换折叠状态时触发，同时提供新状态及触发原因（点击切换按钮 `'clickTrigger'` 或响应式断点 `'responsive'`）。 |
| `onBreakpoint` | `(collapsed: boolean) => void` | 视口跨过配置的 `breakpoint` 断点时触发。 |

### LayoutSider 实例方法

通过 `ref`（类型 `LayoutSiderInstance`）调用滚动方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollTo` | `((options: ScrollToOptions) => void) & ((x: number, y: number) => void)` | 滚动侧栏内容容器，支持 `scrollTo(options)` 与 `scrollTo(x, y)` 两种签名。 |
