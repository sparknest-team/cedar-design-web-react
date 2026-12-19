## Anchor API

可从 `@cedar-design/ui-react` 或 `@cedar-design/ui-react/anchor` 导入 `Anchor`、`AnchorLink` 及类型 `AnchorProps`、`AnchorLinkProps`、`AnchorBoundaryPosition`、`AnchorInstance`、`AnchorLinkInstance`。按需加载样式时导入 `@cedar-design/ui-react/anchor/style`。

### Anchor 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `scrollContainer` | `HTMLElement \| Window \| string` | 所属 `Window` | 可传入元素、`Window` 或锚点所在文档内的选择器。传入元素时，组件控制的滚动限定在该容器及其后代内。 |
| `boundary` | `AnchorBoundaryPosition \| number`（`'start' \| 'end' \| 'center' \| 'nearest' \| number`） | `'start'` | 目标的对齐方式。传入有限像素数值时以起始对齐计算，并调整最外层受管滚动偏移。 |
| `showLine` | `boolean` | `true` | 是否显示导引线及移动中的指示条。 |
| `showBackground` | `boolean` | `true` | 是否显示当前活动链接的背景，可独立于 `showLine` 设置。 |
| `changeHash` | `boolean` | `true` | 是否允许原生片段（hash）导航；设为 `false` 时由组件滚动并保留原地址。 |
| `role` | `AriaRole` | - | 根元素的原生 ARIA 角色；作为导航区使用时可传入 `role="navigation"`。 |
| `aria-label` | `string` | - | 根元素的可访问名称，配合 `role="navigation"` 为导航区块命名。 |
| `className` | `string` | - | 根元素附加类名。 |
| `style` | `CSSProperties` | - | 根元素行内样式。 |

### Anchor 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 锚点列表项（`AnchorLink` 或 `Anchor.Link`）。 |

### Anchor 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(href: string \| undefined, previous: string) => void` | 点击锚点链接时触发，报告所点击的链接 `href`（可为 `undefined`）及点击前的活动片段。 |
| `onChange` | `(href: string) => void` | 新的活动片段渲染生效后触发，`href` 保留传入时的原始写法。 |

### Anchor 实例引用

`ref`（类型 `AnchorInstance`，即 `HTMLDivElement`）指向锚点根 `div` 元素。

### AnchorLink 属性

`Anchor.Link` 与 `AnchorLink` 指向相同的锚点列表项入口。当前活动链接会自动携带 `aria-current="location"`。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `href` | `string` | - | 目标 URL。片段链接支持原始或百分号编码的 ID，并参与当前位置跟踪；其他 URL 由浏览器原生导航。 |

### AnchorLink 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 链接显示内容；同时传入 `children` 时优先显示 `children`。 |
| `children` | `ReactNode` | 自定义链接子节点内容，优先级高于 `title`。 |
| `sublist` | `ReactNode` | 嵌套子级锚点项，组件会自动为它们生成列表容器。 |

### AnchorLink 实例引用

`ref`（类型 `AnchorLinkInstance`，即 `HTMLLIElement`）指向锚点列表项原生 `li` 元素。

### CSS 变量

| 变量 | 默认值 / 说明 |
| --- | --- |
| `--c-anchor-line-width` | 导引线宽度，默认 `2px`。 |
| `--c-anchor-line-slider-height` | 活动指示条初始高度，默认 `12px`。 |
| `--c-anchor-line-background-color` | 导引线背景颜色。 |
| `--c-anchor-line-active-background-color` | 活动指示条颜色。 |
| `--c-anchor-color-title` | 普通状态下链接的文字颜色。 |
| `--c-anchor-color-title-hover` | 悬停状态下链接的文字颜色。 |
| `--c-anchor-color-title-active` | 活动状态下链接的文字颜色。 |
| `--c-anchor-title-hover-background-color` | 链接悬停或高亮时的背景颜色。 |
| `--c-anchor-border-radius-title-hover` | 链接背景圆角。 |
| `--c-anchor-font-size-title` | 链接字号。 |
| `--c-anchor-font-weight-title-hover` | 链接悬停状态字重。 |
| `--c-anchor-font-weight-title-active` | 链接活动状态字重。 |
| `--c-anchor-title-padding-horizontal` | 链接水平方向内边距。 |
| `--c-anchor-title-padding-vertical` | 链接垂直方向内边距。 |
| `--c-anchor-title-margin-bottom` | 链接项底部外边距。 |
| `--c-anchor-sub-item--inset` | 嵌套子级锚点项的缩进偏移。 |
