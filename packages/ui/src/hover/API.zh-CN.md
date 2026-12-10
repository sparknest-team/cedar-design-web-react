## Hover API

从 `@cedar-design/ui-react/hover` 导入 `Hover`、`HoverOverlay`、`useHoverOverlay` 及相关类型；使用覆盖层时请同时导入 `@cedar-design/ui-react/hover/style`。`Hover` 将指针悬停行为绑定到已有 HTML 元素，请将渲染函数提供的 `ref` 绑定到宿主元素上。

### Hover 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `HoverValue`（`CSSProperties \| Record<string, string \| number \| null \| undefined> \| ((hovering: boolean) => void)`） | - | 接收 CSS 属性表，或接收鼠标进入时为 `true`、离开时为 `false` 的回调函数。传入属性表时会临时覆盖宿主行内样式，离开时还原原值与优先级（当样式映射同时包含简写和单项属性时，离开后会完整还原两者涉及的原始声明）。当宿主元素被移除或不再符合 `device` 限制时，仍处于激活态的回调也会收到一次 `false`。 |
| `device` | `'desktop' \| 'mobile'` | - | 根据宿主所属文档的用户代理将悬停绑定限定在桌面端或移动端；省略时默认同时支持两者。 |

### Hover 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | 必填渲染函数，接收需绑定到目标宿主 HTML 元素上的回调 `ref`。 |

### HoverOverlay 属性

`HoverOverlay` 与 `Hover.Overlay` 指向同一个装饰性 `span` 覆盖层组件（带 `aria-hidden="true"`），请将其放置在具有定位（如 `position: relative`）的宿主元素内。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `hovering` | `boolean` | `false` | 是否展示悬停态遮罩透明度，独立于 `focusing` 控制。 |
| `focusing` | `boolean` | `false` | 是否展示键盘聚焦态遮罩透明度，独立于 `hovering` 控制。 |

### HoverOverlay 实例引用

`ref`（类型 `HoverOverlayInstance`，即 `HTMLSpanElement`）指向装饰覆盖层 `span` 元素。

### Hooks

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useHoverOverlay` | `() => { hovering: boolean; handleHovering: (hovering: boolean) => void }` | 返回 `hovering` 状态与 `handleHovering` 回调，可分别传给 `HoverOverlay` 的 `hovering` 和 `Hover` 的 `value`；焦点状态 `focusing` 请按需独立管理。 |

### 样式变量

| 变量 | 默认值 | 说明 |
| --- | --- | --- |
| `--c-hover-overlay-opacity` | `0.04` | 悬停状态下覆盖层的不透明度。 |
| `--c-hover-overlay-focusing-opacity` | `0.12` | 聚焦状态下覆盖层的不透明度。 |
| `--c-hover-transition-duration` | `var(--c-sys-motion-duration-fast)` | 覆盖层过渡动画持续时长。 |
