## API

可从 `@cedar-design/ui-react` 或 `@cedar-design/ui-react/anchor` 导入 `Anchor`、`AnchorLink` 及类型 `AnchorProps`、`AnchorLinkProps`、`AnchorBoundaryPosition`、`AnchorInstance`、`AnchorLinkInstance`。按需加载样式时导入 `@cedar-design/ui-react/anchor/style`。

### Anchor Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `scrollContainer` | 可传入元素、`Window` 或锚点所在文档内的选择器。传入元素时，组件控制的滚动限定在该容器及其后代内。 | `HTMLElement \| Window \| string` | 所属 `Window` |
| `boundary` | 目标的对齐方式。传入有限像素数值时以起始对齐计算，并调整最外层受管滚动偏移。 | `AnchorBoundaryPosition \| number`（`'start' \| 'end' \| 'center' \| 'nearest' \| number`） | `'start'` |
| `showLine` | 是否显示导引线及移动中的指示条。 | `boolean` | `true` |
| `showBackground` | 是否显示当前活动链接的背景，可独立于 `showLine` 设置。 | `boolean` | `true` |
| `changeHash` | 是否允许原生片段（hash）导航；设为 `false` 时由组件滚动并保留原地址。 | `boolean` | `true` |
| `role` | 根元素的原生 ARIA 角色；作为导航区使用时可传入 `role="navigation"`。 | `AriaRole` | - |
| `aria-label` | 根元素的可访问名称，配合 `role="navigation"` 为导航区块命名。 | `string` | - |
| `className` | 根元素附加类名。 | `string` | - |
| `style` | 根元素行内样式。 | `CSSProperties` | - |

### Anchor Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 锚点列表项（`AnchorLink` 或 `Anchor.Link`）。 |

### Anchor Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onSelect` | `(href: string \| undefined, previous: string) => void` | 点击锚点链接时触发，报告所点击的链接 `href`（可为 `undefined`）及点击前的活动片段。 |
| `onChange` | `(href: string) => void` | 新的活动片段渲染生效后触发，`href` 保留传入时的原始写法。 |

### Anchor Methods

`ref`（类型 `AnchorInstance`，即 `HTMLDivElement`）指向锚点根 `div` 元素。

### AnchorLink Props

`Anchor.Link` 与 `AnchorLink` 指向相同的锚点列表项入口。当前活动链接会自动携带 `aria-current="location"`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `href` | 目标 URL。片段链接支持原始或百分号编码的 ID，并参与当前位置跟踪；其他 URL 由浏览器原生导航。 | `string` | - |

### AnchorLink Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 链接显示内容；同时传入 `children` 时优先显示 `children`。 |
| `children` | `ReactNode` | 自定义链接子节点内容，优先级高于 `title`。 |
| `sublist` | `ReactNode` | 嵌套子级锚点项，组件会自动为它们生成列表容器。 |

### AnchorLink Methods

`ref`（类型 `AnchorLinkInstance`，即 `HTMLLIElement`）指向锚点列表项原生 `li` 元素。

## Types

```ts
import {
  AnchorLink,
  Anchor,
  type AnchorBoundaryPosition,
  type AnchorInstance,
  type AnchorLinkInstance,
  type AnchorLinkProps,
  type AnchorProps,
} from '@cedar-design/ui-react'
```

```ts
export type AnchorBoundaryPosition = "start" | "end" | "center" | "nearest"
export type AnchorInstance = HTMLDivElement
export type AnchorLinkInstance = HTMLLIElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-anchor-border-radius-title-hover` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-anchor-line-background-color` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-anchor-line-background-color-active` | `var(--c-primary-6)` | `background-color` |
| `--c-anchor-title-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-anchor-title-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-anchor-title-text-color-active` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-anchor-title-text-color-hover` | `var(--c-primary-5)` | `color` |
| `--c-anchor-font-size-title` | `14px` | `font-size` |
| `--c-anchor-font-weight-title-active` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-anchor-font-weight-title-hover` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-anchor-line-slider-height` | `12px` | `height` |
| `--c-anchor-line-width` | `2px` | `inset-inline-start`, `width` |
| `--c-anchor-sub-item-inset` | `-6px` | `margin-inline-start` |
| `--c-anchor-title-margin-bottom` | `var(--c-sys-space-1)` | `margin-bottom` |
| `--c-anchor-title-padding-horizontal` | `16px` | `padding-inline-start` |
| `--c-anchor-title-padding-vertical` | `4px` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-anchor-border-radius-title-hover: var(--c-sys-radius-sm);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
