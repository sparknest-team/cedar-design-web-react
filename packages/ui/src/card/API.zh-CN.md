## API

从 `@cedar-design/ui-react/card` 导入 `Card`、`CardProps` 和 `CardInstance`，从 `@cedar-design/ui-react/card/style` 导入样式。`Card` 渲染为原生 `div`，以下属性可与原生根节点属性配合使用。

### Card Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `variant` | 卡片视觉外观变体。 | `'outline' \| 'tonal' \| 'default'` | `'outline'` |
| `size` | 卡片内容密度尺寸；未显式传入时，Cedar 在全局配置尺寸为 `'xs'` 或 `'sm'` 时使用 `'sm'`，其余情况使用 `'md'`。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `direction` | 封面与正文的排列方向。 | `'column' \| 'row' \| 'row-reverse'` | `'column'` |
| `footerAlign` | 页脚内容的水平对齐方式，起止位置随阅读方向变化。 | `'start' \| 'center' \| 'end'` | `'end'` |
| `hoverable` | 是否开启悬停交互反馈。 | `boolean` | `false` |
| `ripple` | 是否开启点击水波纹反馈。 | `boolean` | `false` |
| `elevation` | 在 `'default'` 外观下支持 `0–24` 级阴影，`true` 对应第 `1` 级。 | `boolean \| number` | `false` |
| `headingLevel` | 标题语义级别；传入 `1` 至 `6` 时将 `title` 渲染为对应的原生 `h1`–`h6` 元素，省略时使用 `span`。 | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | - |
| `titleStyle` | 标题区域自定义行内样式。 | `CSSProperties` | - |
| `topDivider` | 是否在头部下方显示顶部分隔线。 | `boolean` | `false` |
| `bottomDivider` | 是否在页脚上方显示底部分隔线。 | `boolean` | `false` |
| `flush` | 取消正文区内边距（保留标题与页脚内边距），便于内部列表、表格或自定义整行组件贴边铺满。 | `boolean` | `false` |
| `imageSrc` | 封面图片地址；传入自定义 `cover` 时以 `cover` 优先。 | `string` | - |
| `imageAlt` | 封面图片替代文字；信息性图片请提供描述文本，装饰性图片传空字符串 `""`。 | `string` | - |
| `imageFit` | 封面图片的填充裁剪方式。 | `'fill' \| 'contain' \| 'cover' \| 'none' \| 'scale-down'` | `'cover'` |
| `imageWidth` | 封面图片宽度。 | `string \| number` | - |
| `imageHeight` | 封面图片高度。 | `string \| number` | - |
| `floating` | 受控设置纵向（`direction="column"`）卡片的浮层展开状态；关闭时通过 `onFloatingChange` 传入 `false`，调用方需同步状态。已挂载的 `Card` 移入同源 `iframe` 后，面板内的 `Escape` 可立即关闭。 | `boolean` | `false` |
| `floatingDuration` | 浮层展开与收起的过渡动画时长（毫秒）。 | `number` | `250` |
| `aria-label` | 浮层展开面板的可访问名称（无自定义 `header` 时也可由纯文本 `title` 自动命名）。 | `string` | - |
| `aria-labelledby` | 关联自定义可见标题元素 ID 以为展开面板命名。 | `string` | - |
| `ariaLabel` | 兼容展开面板 `aria-label` 的驼峰属性别名。 | `string` | - |
| `ariaLabelledby` | 兼容展开面板 `aria-labelledby` 的驼峰属性别名。 | `string` | - |
| `closeButtonAriaLabel` | 展开面板默认关闭按钮的可访问名称。 | `string` | - |

### Card Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 标题内容；未设置自定义 `header` 且为纯文本时可用于为展开面板提供默认可访问名称。 |
| `subtitle` | `ReactNode` | 副标题内容。 |
| `description` | `ReactNode` | 标题区辅助描述内容。 |
| `titleAction` | `ReactNode` | 标题区右侧附加操作节点。 |
| `header` | `ReactNode` | 自定义整个卡片头部区域，替换默认的 `title` / `subtitle` / `description` 结构。 |
| `children` | `ReactNode` | 卡片主体正文内容。 |
| `footer` | `ReactNode` | 卡片底部页脚内容。 |
| `cover` | `ReactNode` | 自定义封面节点，优先级高于 `imageSrc`。 |
| `floatingContent` | `ReactNode` | 卡片处于 `floating` 展开态时额外展示的展开区内容。 |
| `closeButton` | `ReactNode \| ((close: () => void) => ReactNode)` | 自定义浮层关闭控件；传入渲染函数时接收 `close` 关闭触发函数。保留的 `close` 函数会调用最新回调，并在组件被 `Activity` 隐藏或卸载期间暂停响应。 |

### Card Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onFloatingChange` | `(value: boolean) => void` | 浮层卡片请求更新展开状态（如点击关闭控件或按下 `Escape` 请求 `false`）时触发。 |
| `onClick` | `(event: MouseEvent<HTMLDivElement>) => void` | 卡片自身 DOM 内发生点击时接收 React 鼠标事件；通过 Portal 渲染到外部容器的按钮仍独立处理自身点击。 |

### Card Methods

`ref`（类型 `CardInstance`，即 `HTMLDivElement`）指向卡片根 `div` 元素。

## Types

```ts
import {
  Card,
  type CardDirection,
  type CardFit,
  type CardFooterAlign,
  type CardHeadingLevel,
  type CardInstance,
  type CardProps,
  type CardSize,
  type CardVariant,
} from '@cedar-design/ui-react'
```

```ts
export type CardVariant = (typeof cardVariants)[number]
export type CardSize = ComponentSize
export type CardHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type CardDirection = (typeof cardDirections)[number]
export type CardFooterAlign = "start" | "center" | "end"
export type CardFit = "fill" | "contain" | "cover" | "none" | "scale-down"
export type CardInstance = HTMLDivElement
```

## CSS Variables

普通背景、filled 背景和描边分别使用 `surface-default`、`surface-muted`、`border-default`；标题、正文和辅助文字分别使用 `content-primary`、`content-tertiary`、`content-secondary`。展开后的悬浮按钮使用 `content-primary`，深色关闭按钮上的文字和图标使用 `content-on-dark`。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-card-animation-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-card-animation-easing` | `var(--c-sys-motion-easing-standard)` | `transition-timing-function` |
| `--c-card-background-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-card-border-color` | `var(--c-sys-surface-card-border-color)` | `border` |
| `--c-card-border-radius` | `var(--c-sys-surface-card-border-radius)` | `border-radius` |
| `--c-card-border-width` | `var(--c-sys-surface-card-border-width)` | `border` |
| `--c-card-box-shadow` | `var(--c-sys-surface-card-shadow)` | `box-shadow` |
| `--c-card-close-button-background-color` | `#212121` | `background-color` |
| `--c-card-close-button-border-radius` | `50%` | `border-radius` |
| `--c-card-close-button-icon-size` | `24px` | `font-size` |
| `--c-card-close-button-size` | `56px` | `height`, `width` |
| `--c-card-close-button-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-card-content-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-card-content-font-size` | `15px` | `font-size` |
| `--c-card-content-margin` | `16px 0 0 0` | `margin` |
| `--c-card-content-padding` | `0 16px` | `padding` |
| `--c-card-content-row-margin` | `16px 0 0 0` | `margin` |
| `--c-card-description-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-card-description-font-size` | `15px` | `font-size` |
| `--c-card-description-margin` | `6px 0 0 0` | `margin` |
| `--c-card-description-padding` | `0 16px` | `padding` |
| `--c-card-filled-background-color` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-card-floating-buttons-bottom` | `16px` | `bottom` |
| `--c-card-floating-buttons-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-card-floating-buttons-right` | `16px` | `inset-inline-end` |
| `--c-card-footer-bottom` | `9px` | `bottom` |
| `--c-card-footer-margin` | `16px 0 0 0` | `margin` |
| `--c-card-footer-padding` | `0 16px` | `padding` |
| `--c-card-footer-right` | `13px` | `inset-inline-end`, `inset-inline-start` |
| `--c-card-heading-size-step` | `1px` | `font-size` |
| `--c-card-hover-shadow` | `var(--c-sys-shadow-sm)` | `box-shadow` |
| `--c-card-image-height` | `200px` | `height` |
| `--c-card-image-width` | `100%` | `width` |
| `--c-card-line-height` | `22px` | `line-height` |
| `--c-card-outline-color` | `var(--c-card-border-color)` | `border` |
| `--c-card-padding` | `0 0 15px 0` | `padding` |
| `--c-card-row-height` | `140px` | `min-height` |
| `--c-card-row-image-width` | `140px` | `width` |
| `--c-card-row-line-height` | `1.5` | `line-height` |
| `--c-card-size-lg-section-margin` | `20px 0 0` | `margin` |
| `--c-card-size-lg-section-padding` | `0 20px` | `padding` |
| `--c-card-size-lg-title-font-size` | `20px` | `font-size` |
| `--c-card-size-sm-section-margin` | `12px 0 0` | `margin` |
| `--c-card-size-sm-section-padding` | `0 12px` | `padding` |
| `--c-card-size-sm-title-font-size` | `20px` | `font-size` |
| `--c-card-size-xl-section-margin` | `24px 0 0` | `margin` |
| `--c-card-size-xl-section-padding` | `0 24px` | `padding` |
| `--c-card-size-xl-title-font-size` | `20px` | `font-size` |
| `--c-card-size-xs-section-margin` | `8px 0 0` | `margin` |
| `--c-card-size-xs-section-padding` | `0 8px` | `padding` |
| `--c-card-size-xs-title-font-size` | `20px` | `font-size` |
| `--c-card-subtitle-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-card-subtitle-font-size` | `15px` | `font-size` |
| `--c-card-subtitle-margin` | `10px 0 0 0` | `margin` |
| `--c-card-subtitle-padding` | `0 16px` | `padding` |
| `--c-card-subtitle-row-margin` | `-8px 0 0 0` | `margin` |
| `--c-card-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-card-title-font-size` | `20px` | `font-size` |
| `--c-card-title-margin` | `16px 0 0 0` | `margin` |
| `--c-card-title-padding` | `0 16px` | `padding` |
| `--c-card-title-row-margin` | `16px 0 12px` | `margin` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-card-background-color: var(--c-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 尺寸与动效

横向内容区的间距由 `--c-card-content-row-margin` 控制。动效时长 `--c-card-animation-duration` 默认为 `var(--c-sys-motion-duration-slow)`，曲线 `--c-card-animation-easing` 默认为 `var(--c-sys-motion-easing-standard)`；启用减少动态效果时关闭 Card 的过渡。
