## Scrollbar API

可从 `@cedar-design/ui-react` 或 `@cedar-design/ui-react/scrollbar` 导入 `Scrollbar`、`ScrollbarProps` 和 `ScrollbarInstance`。按需加载样式时导入 `@cedar-design/ui-react/scrollbar/style`。

### 属性

其余原生 `HTMLDivElement` 属性（如 `id`、`dir`、`className`、`style`、`role`、`tabIndex`、`aria-label` 等）均直接作用于内部原生视口。要支持键盘滚动，可将视口设为可聚焦并提供可访问名称。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `type` | `'embed' \| 'track'` | `'embed'` | 默认的 `'embed'` 让滚动条贴于视口内侧；`'track'` 在视口外侧为可见的轨道预留空间 |
| `outerClass` | `OuterClass` | `-` | 外框的类名，支持字符串、布尔类名对象及其数组 |
| `outerStyle` | `ScrollbarOuterStyle` | `undefined` | 外框的样式，支持样式对象、CSS 声明字符串、嵌套数组及条件值 `false` |
| `hide` | `boolean` | `false` | 是否隐藏所有自定义滚动条轨道；内容仍可通过原生方式滚动 |
| `disableHorizontal` | `boolean` | `false` | 是否隐藏横向自定义滚动条轨道；内容仍可通过原生方式滚动 |
| `disableVertical` | `boolean` | `false` | 是否隐藏纵向自定义滚动条轨道；内容仍可通过原生方式滚动 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 原生视口中的滚动内容；组件会自动观察视口与子内容的尺寸和变化 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onScroll` | `(event: Event) => void` | 视口滚动时触发，收到视口的原生 `Event`；返回 Promise 不会延迟滚动 |

### 实例方法

通过 `ref`（类型 `ScrollbarInstance`）可访问以下成员与方法。水平滚动使用浏览器的原生坐标（Chromium 在 RTL 下的横向偏移可以是负值）。恢复保留的视口后，原实例引用可以继续发送命令；视口断开期间发出的命令不会改变滚动位置。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `containerRef` | `readonly HTMLDivElement \| null` | 当前原生视口元素；视口断开时为 `null` |
| `scrollTo` | `(options?: number \| ScrollToOptions, y?: number) => void` | 转发两个原生坐标 `(x, y)`（提供任一坐标时，省略的坐标默认为 `0`），或转发原生 `ScrollToOptions`（包括 `left`、`top` 和 `behavior`） |
| `scrollTop` | `(top: number) => void` | 设置纵向单轴坐标（支持 `0`）；横向坐标按浏览器的原生规则处理 |
| `scrollLeft` | `(left: number) => void` | 设置横向单轴坐标（支持 `0`）；纵向坐标按浏览器的原生规则处理 |

### CSS 变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--c-scrollbar-track-size` | `15px` | 纵向轨道宽度和横向轨道高度 |
| `--c-scrollbar-track-background-color` | `-` | 外置轨道的背景色 |
| `--c-scrollbar-track-border-color` | `-` | 轨道边框颜色 |
| `--c-scrollbar-track-border-size` | `1px` | 轨道边框粗细 |
| `--c-scrollbar-thumb-bar-size` | `9px` | 滑块宽度或高度 |
| `--c-scrollbar-thumb-bar-border-radius` | `6px` | 滑块圆角半径 |
| `--c-scrollbar-thumb-bar-background-color` | `-` | 滑块在普通空闲状态下的背景色 |
| `--c-scrollbar-thumb-bar-background-color-hover` | `-` | 滑块在悬停或拖动状态下的背景色 |
