## API

从 `@cedar-design/ui-react/badge` 导入 `Badge`、`BadgeProps` 和 `BadgeInstance`，从 `@cedar-design/ui-react/badge/style` 导入样式。

### Badge Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `content` | 角标显示的数字或文本；省略 `content` 时默认显示圆点。 | `string \| number` | - |
| `dot` | 是否强制以圆点样式展示角标（省略 `content` 时同样默认显示圆点）。 | `boolean` | `false` |
| `max` | 数字角标封顶上限；`content` 为数值且超过 `max` 时显示 `{max}+`，设为 `0` 时不设上限。 | `number` | `99` |
| `show` | 控制角标指示器是否可见。 | `boolean` | `true` |
| `showZero` | 当 `content` 为数字 `0` 时是否仍然显示角标。 | `boolean` | `false` |
| `description` | 未传入 `children` 时作为宿主展示的纯文本描述内容。 | `string` | - |
| `mode` | 角标排布模式（悬浮或行内）；无宿主内容单独使用时自动采用行内布局。 | `'floating' \| 'inline'` | `'floating'` |
| `position` | 悬浮角标（`mode="floating"`）相对于宿主的方位。 | `'top-right' \| 'top-left' \| 'bottom-right' \| 'bottom-left' \| 'left' \| 'right'` | `'top-right'` |
| `inlinePosition` | 行内角标（`mode="inline"`）在宿主前后的阅读方向位置。 | `'start' \| 'end'` | `'end'` |
| `offsetX` | 悬浮角标的水平偏移像素值（仅悬浮模式生效）。 | `number` | `0` |
| `offsetY` | 角标的垂直偏移像素值。 | `number` | `0` |
| `size` | 角标尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | 角标语义状态色。 | `'default' \| 'primary' \| 'secondary' \| 'info' \| 'success' \| 'warning' \| 'danger' \| 'accent'` | `'danger'` |
| `variant` | 角标视觉变体。 | `'default' \| 'outline' \| 'tonal'` | `'default'` |
| `color` | 自定义角标背景色（`outline` 变体下作为边框色及回退文字色，`tonal` 变体下自动派生半透明浅底与文字色）。 | `string` | - |
| `textColor` | 自定义角标文字颜色。 | `string` | - |

### Badge Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `badgeContent` | `ReactNode` | 自定义角标指示器节点内容，替换默认的圆点或数值胶囊。 |
| `children` | `ReactNode` | 徽标挂载的主体宿主节点，优先级高于 `description`；未传 `children` 且无 `description` 时徽标按独立行内模式展示。 |

### Badge Methods

`ref`（类型 `BadgeInstance`，即 `HTMLSpanElement`）指向徽标外层根 `span` 元素。

## Types

```ts
import {
  Badge,
  type BadgeInlinePosition,
  type BadgeInstance,
  type BadgeMode,
  type BadgePosition,
  type BadgeProps,
  type BadgeVariant,
} from '@cedar-design/ui-react'
```

## CSS Variables

以下为组件使用的 css 变量，可以使用 [ThemeProvider 组件](/themes/) 进行样式定制。

填充徽标的配色以 Button 为准：primary、info、success、warning、danger、secondary 使用 `content-on-dark`；default 在亮色为黑底白字、暗色为浅灰底深字；tertiary 在亮色使用 `content-on-dark`，暗色使用 `content-primary`。默认通知徽标使用红底白字。

彩色轮廓文字和描边与 Button 一致，使用对应的 `content-brand` / `content-info` / `content-success` / `content-warning` / `content-danger` 语义色；secondary 与 tertiary 轮廓均使用 `content-secondary` 保持可读性。`variant-outline-bg-color` 对所有状态均生效，默认透明。`color` 属性覆盖轮廓文字和描边，`text-color` 进一步覆盖文字；二者均保留背景变量的控制权。自定义前景或背景后须重新验证对比度。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-badge-background-color` | `var(--c-danger-7)` | `background-color` |
| `--c-badge-border-color` | `var(--c-sys-color-surface-default)` | `background-color`, `box-shadow` |
| `--c-badge-description-size-lg-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-badge-description-size-md-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-badge-description-size-sm-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-description-size-xl-font-size` | `var(--c-sys-font-size-xl)` | `font-size` |
| `--c-badge-description-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-description-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-badge-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-badge-offset` | `2px` | `bottom`, `left`, `right`, `top` |
| `--c-badge-ring-width` | `2px` | `box-shadow`, `line-height` |
| `--c-badge-size-lg-border-radius` | `28px` | `border-radius` |
| `--c-badge-size-lg-dot-height` | `7px` | `height` |
| `--c-badge-size-lg-dot-width` | `7px` | `width` |
| `--c-badge-size-lg-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-badge-size-lg-height` | `28px` | `line-height`, `min-width` |
| `--c-badge-size-lg-padding` | `0 var(--c-sys-space-4)` | `padding` |
| `--c-badge-size-lg-scale` | `1` | `transform` |
| `--c-badge-size-lg-space` | `var(--c-sys-space-3)` | `margin-inline` |
| `--c-badge-size-md-border-radius` | `24px` | `border-radius` |
| `--c-badge-size-md-dot-height` | `6px` | `height` |
| `--c-badge-size-md-dot-width` | `6px` | `width` |
| `--c-badge-size-md-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-size-md-height` | `24px` | `line-height`, `min-width` |
| `--c-badge-size-md-padding` | `0 var(--c-sys-space-4)` | `padding` |
| `--c-badge-size-md-scale` | `1` | `transform` |
| `--c-badge-size-md-space` | `var(--c-sys-space-3)` | `margin-inline` |
| `--c-badge-size-sm-border-radius` | `20px` | `border-radius` |
| `--c-badge-size-sm-dot-height` | `5px` | `height` |
| `--c-badge-size-sm-dot-width` | `5px` | `width` |
| `--c-badge-size-sm-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-size-sm-height` | `20px` | `line-height`, `min-width` |
| `--c-badge-size-sm-padding` | `0 var(--c-sys-space-3)` | `padding` |
| `--c-badge-size-sm-scale` | `0.8333` | `transform` |
| `--c-badge-size-sm-space` | `var(--c-sys-space-1)` | `margin-inline` |
| `--c-badge-size-xl-border-radius` | `32px` | `border-radius` |
| `--c-badge-size-xl-dot-height` | `8px` | `height` |
| `--c-badge-size-xl-dot-width` | `8px` | `width` |
| `--c-badge-size-xl-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-badge-size-xl-height` | `32px` | `line-height`, `min-width` |
| `--c-badge-size-xl-padding` | `0 10px` | `padding` |
| `--c-badge-size-xl-scale` | `1` | `transform` |
| `--c-badge-size-xl-space` | `var(--c-sys-space-4)` | `margin-inline` |
| `--c-badge-size-xs-border-radius` | `20px` | `border-radius` |
| `--c-badge-size-xs-dot-height` | `4px` | `height` |
| `--c-badge-size-xs-dot-width` | `4px` | `width` |
| `--c-badge-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-badge-size-xs-height` | `20px` | `line-height`, `min-width` |
| `--c-badge-size-xs-padding` | `0 var(--c-sys-space-3)` | `padding` |
| `--c-badge-size-xs-scale` | `0.6667` | `transform` |
| `--c-badge-size-xs-space` | `0px` | `margin-inline` |
| `--c-badge-status-danger-background-color` | `var(--c-sys-color-status-danger)` | `background-color` |
| `--c-badge-status-danger-text-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-badge-status-default-background-color` | `var(--c-sys-color-status-default)` | `background-color` |
| `--c-badge-status-default-text-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-badge-status-info-background-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-badge-status-info-text-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-badge-status-primary-background-color` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-badge-status-primary-text-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-badge-status-secondary-background-color` | `var(--c-sys-color-status-secondary)` | `background-color` |
| `--c-badge-status-secondary-text-color` | `var(--c-sys-color-content-on-secondary)` | `color` |
| `--c-badge-status-success-background-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-badge-status-success-text-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-badge-status-tertiary-background-color` | `var(--c-sys-color-status-tertiary)` | `background-color` |
| `--c-badge-status-tertiary-text-color` | `var(--c-sys-color-content-on-tertiary)` | `color` |
| `--c-badge-status-warning-background-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-badge-status-warning-text-color` | `var(--c-sys-color-content-on-warning)` | `color` |
| `--c-badge-text-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-badge-variant-outline-background-color` | `transparent` | `background-color` |
| `--c-badge-variant-outline-status-danger-text-color` | `var(--c-sys-color-content-danger)` | `border`, `color` |
| `--c-badge-variant-outline-status-default-text-color` | `var(--c-sys-color-content-primary)` | `border`, `color` |
| `--c-badge-variant-outline-status-info-text-color` | `var(--c-sys-color-content-info)` | `border`, `color` |
| `--c-badge-variant-outline-status-primary-text-color` | `var(--c-sys-color-content-brand)` | `border`, `color` |
| `--c-badge-variant-outline-status-secondary-text-color` | `var(--c-sys-color-content-secondary)` | `border`, `color` |
| `--c-badge-variant-outline-status-success-text-color` | `var(--c-sys-color-content-success)` | `border`, `color` |
| `--c-badge-variant-outline-status-tertiary-text-color` | `var(--c-sys-color-content-tertiary)` | `border`, `color` |
| `--c-badge-variant-outline-status-warning-text-color` | `var(--c-sys-color-content-warning)` | `border`, `color` |
| `--c-badge-variant-outline-text-color` | `var(--c-sys-color-content-danger)` | `border`, `color` |
| `--c-badge-variant-tonal-background-color` | `color-mix(in srgb, var(--c-sys-color-content-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-danger) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-badge-variant-tonal-status-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-content-danger) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-badge-variant-tonal-status-danger-text-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-badge-variant-tonal-status-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 12%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-badge-variant-tonal-status-default-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-badge-variant-tonal-status-info-background-color` | `color-mix(in srgb, var(--c-sys-color-content-info) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-badge-variant-tonal-status-info-text-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-badge-variant-tonal-status-primary-background-color` | `color-mix(in srgb, var(--c-sys-color-content-brand) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-badge-variant-tonal-status-primary-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-badge-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) var(--c-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--c-badge-variant-tonal-status-secondary-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-badge-variant-tonal-status-success-background-color` | `color-mix(in srgb, var(--c-sys-color-content-success) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-badge-variant-tonal-status-success-text-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-badge-variant-tonal-status-tertiary-background-color` | `color-mix(in srgb, var(--c-sys-color-content-tertiary) var(--c-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--c-badge-variant-tonal-status-tertiary-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-badge-variant-tonal-status-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-content-warning) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-badge-variant-tonal-status-warning-text-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-badge-variant-tonal-text-color` | `var(--c-sys-color-content-danger)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-badge-background-color: var(--c-danger-7);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
