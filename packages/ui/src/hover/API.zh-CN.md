## API

从 `@cedar-design/ui-react/hover` 导入 `Hover`、`HoverOverlay`、`useHoverOverlay` 及相关类型；使用覆盖层时请同时导入 `@cedar-design/ui-react/hover/style`。`Hover` 将指针悬停行为绑定到已有 HTML 元素，请将渲染函数提供的 `ref` 绑定到宿主元素上。

### Hover Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 接收 CSS 属性表，或接收鼠标进入时为 `true`、离开时为 `false` 的回调函数。传入属性表时会临时覆盖宿主行内样式，离开时还原原值与优先级（当样式映射同时包含简写和单项属性时，离开后会完整还原两者涉及的原始声明）。当宿主元素被移除或不再符合 `device` 限制时，仍处于激活态的回调也会收到一次 `false`。 | `HoverValue`（`CSSProperties \| Record<string, string \| number \| null \| undefined> \| ((hovering: boolean) => void)`） | - |
| `device` | 根据宿主所属文档的用户代理将悬停绑定限定在桌面端或移动端；省略时默认同时支持两者。 | `'desktop' \| 'mobile'` | - |

### Hover Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `(ref: (element: HTMLElement \| null) => void) => ReactNode` | 必填渲染函数，接收需绑定到目标宿主 HTML 元素上的回调 `ref`。 |

### HoverOverlay Props

`HoverOverlay` 与 `Hover.Overlay` 指向同一个装饰性 `span` 覆盖层组件（带 `aria-hidden="true"`），请将其放置在具有定位（如 `position: relative`）的宿主元素内。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `hovering` | 是否展示悬停态遮罩透明度，独立于 `focusing` 控制。 | `boolean` | `false` |
| `focusing` | 是否展示键盘聚焦态遮罩透明度，独立于 `hovering` 控制。 | `boolean` | `false` |

### HoverOverlay Methods

`ref`（类型 `HoverOverlayInstance`，即 `HTMLSpanElement`）指向装饰覆盖层 `span` 元素。

### Hover Hooks

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `useHoverOverlay` | `() => { hovering: boolean; handleHovering: (hovering: boolean) => void }` | 返回 `hovering` 状态与 `handleHovering` 回调，可分别传给 `HoverOverlay` 的 `hovering` 和 `Hover` 的 `value`；焦点状态 `focusing` 请按需独立管理。 |

## Types

```ts
import {
  HoverOverlay,
  Hover,
  useHoverOverlay,
  type HoverHTMLElement,
  type HoverInstance,
  type HoverOverlayInstance,
  type HoverOverlayProps,
  type HoverProps,
  type HoverValue,
} from '@cedar-design/ui-react'
```

```ts
export type HoverValue = | CSSProperties | Record<string, string | number | null | undefined> | ((hovering: boolean) => void)
export type HoverHTMLElement = HTMLElement
export type HoverInstance = InstanceType<typeof Hover>
export type HoverOverlayInstance = HTMLSpanElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-hover-overlay-focusing-opacity` | `0.12` | `opacity` |
| `--c-hover-overlay-opacity` | `0.04` | `opacity` |
| `--c-hover-transition-duration` | `var(--c-sys-motion-duration-fast)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-hover-overlay-focusing-opacity: 0.12;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
