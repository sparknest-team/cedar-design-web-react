## API

从 `@cedar-design/ui-react/tag` 导入 `Tag`、`TagProps`、`TagInstance`、`TagColor`、`TagVariant`，从 `@cedar-design/ui-react/tag/style` 导入样式。

### Tag Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 标签尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `status` | 语义状态色；未指定 `color` 时生效。 | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `variant` | 标签表面外观变体（`default` 为实心填充，`tonal` 为柔和半透明底）。 | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` |
| `color` | 预设调色板名称（如 `'red'`、`'orangered'`、`'orange'`、`'gold'`、`'lime'`、`'green'`、`'cyan'`、`'blue'`、`'brand'`、`'purple'`、`'pinkpurple'`、`'magenta'`、`'gray'`）或任意自定义 CSS 颜色值。 | `TagColor \| string` | `-` |
| `textColor` | 自定义标签文字颜色。 | `string` | `-` |
| `shape` | 标签圆角形态。 | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `nowrap` | 是否禁止标签文本换行并启用单行截断包裹。 | `boolean` | `false` |
| `checkable` | 是否启用可选中交互（启用后根节点具备 `role="checkbox"` 与键盘 `Enter` / 空格切换能力）。 | `boolean` | `false` |
| `value` | `checkable` 开启时的受控选中状态。 | `boolean` | `-` |
| `defaultValue` | `checkable` 开启时的非受控初始选中状态。 | `boolean` | `true` |
| `closable` | 是否渲染独立的关闭按钮控件。 | `boolean` | `false` |
| `show` | 标签可见性的受控状态。 | `boolean` | `-` |
| `defaultShow` | 标签可见性的非受控初始状态。 | `boolean` | `true` |
| `closeButtonAriaLabel` | 关闭按钮的无障碍名称；未设置时使用当前语言环境的默认“关闭”文案。 | `string` | `-` |
| `loading` | 标记操作正在进行；加载期间禁用选中切换并移除关闭控件。 | `boolean` | `false` |

### Tag Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 标签主体文本或自定义内容。 |
| `icon` | `ReactNode` | 前置图标节点。 |
| `closeIcon` | `ReactNode` | 自定义关闭按钮图标节点。 |

### Tag Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean) => void` | 可选中标签切换状态时首先触发，报告提议的选中布尔值。 |
| `onChange` | `(checked: boolean) => void` | 在 `onValueChange` 之后触发，报告提议的选中布尔值。 |
| `onCheck` | `(checked: boolean, event: MouseEvent<HTMLSpanElement>) => void` | 在 `onChange` 之后触发，同时接收提议的选中布尔值与触发点击事件。 |
| `onShowChange` | `(visible: boolean) => void` | 激活关闭控件时触发，请求将可见状态设为 `false`。 |
| `onClose` | `(event: MouseEvent<HTMLSpanElement>) => void` | 激活关闭控件时在 `onShowChange` 之后触发，接收关闭控件的点击事件。 |

### Tag Methods

`ref`（类型 `TagInstance`，即 `HTMLSpanElement`）指向标签根层 `<span>` DOM 元素。

## Types

```ts
import {
  TAG_COLORS,
  Tag,
  type TagColor,
  type TagEmits,
  type TagInstance,
  type TagProps,
  type TagShape,
  type TagSlots,
  type TagVariant,
} from '@cedar-design/ui-react'
```

```ts
export type TagColor = typeof TAG_COLORS[number]
export type TagVariant = SurfaceVariant
export type TagShape = ControlShape
export type TagInstance = HTMLSpanElement
```

## CSS Variables

状态文字与 outline 描边使用对应的主题语义色，彩色填充使用浅色背景。未选中时保持中性，已选中状态色优先于 hover；默认中性背景在 fill-2 与 fill-3 之间切换。color 优先于 status。自定义背景时需保证文字对比度，必要时设置 text-color。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-tag-background-color-not-checked-hover` | `var(--c-sys-color-state-hover)` | `background-color` |
| `--c-tag-blue-background-color` | `var(--c-blue-1)` | `background-color` |
| `--c-tag-blue-background-color-hover` | `var(--c-blue-2)` | `background-color` |
| `--c-tag-blue-border-color` | `transparent` | `border-color` |
| `--c-tag-blue-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-blue-icon-color` | `var(--c-blue-6)` | `color` |
| `--c-tag-blue-text-color` | `var(--c-blue-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-tag-border-type` | `solid` | `border` |
| `--c-tag-border-width` | `var(--c-sys-border-width)` | `border`, `line-height` |
| `--c-tag-brand-background-color` | `var(--c-brand-1)` | `background-color` |
| `--c-tag-brand-background-color-hover` | `var(--c-brand-2)` | `background-color` |
| `--c-tag-brand-border-color` | `transparent` | `border-color` |
| `--c-tag-brand-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-brand-icon-color` | `var(--c-brand-6)` | `color` |
| `--c-tag-brand-text-color` | `var(--c-brand-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-close-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-tag-close-margin-left` | `var(--c-sys-space-2)` | `margin-inline-start` |
| `--c-tag-custom-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-tag-cyan-background-color` | `var(--c-cyan-1)` | `background-color` |
| `--c-tag-cyan-background-color-hover` | `var(--c-cyan-2)` | `background-color` |
| `--c-tag-cyan-border-color` | `transparent` | `border-color` |
| `--c-tag-cyan-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-cyan-icon-color` | `var(--c-cyan-6)` | `color` |
| `--c-tag-cyan-text-color` | `var(--c-cyan-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) var(--c-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--c-tag-default-background-color-hover` | `var(--c-sys-color-fill-default)` | `background-color` |
| `--c-tag-default-border-color` | `transparent` | `border-color` |
| `--c-tag-default-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-default-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-tag-default-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-tag-fade-duration` | `var(--c-sys-motion-duration-fast)` | `transition` |
| `--c-tag-gold-background-color` | `var(--c-gold-1)` | `background-color` |
| `--c-tag-gold-background-color-hover` | `var(--c-gold-2)` | `background-color` |
| `--c-tag-gold-border-color` | `transparent` | `border-color` |
| `--c-tag-gold-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-gold-icon-color` | `var(--c-gold-6)` | `color` |
| `--c-tag-gold-text-color` | `var(--c-gold-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-gray-background-color` | `var(--c-gray-2)` | `background-color` |
| `--c-tag-gray-background-color-hover` | `var(--c-gray-3)` | `background-color` |
| `--c-tag-gray-border-color` | `transparent` | `border-color` |
| `--c-tag-gray-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-gray-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-tag-gray-text-color` | `var(--c-sys-color-content-secondary)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-green-background-color` | `var(--c-green-1)` | `background-color` |
| `--c-tag-green-background-color-hover` | `var(--c-green-2)` | `background-color` |
| `--c-tag-green-border-color` | `transparent` | `border-color` |
| `--c-tag-green-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-green-icon-color` | `var(--c-green-6)` | `color` |
| `--c-tag-green-text-color` | `var(--c-green-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-icon-margin-right` | `var(--c-sys-space-2)` | `margin-inline-end` |
| `--c-tag-lime-background-color` | `var(--c-lime-1)` | `background-color` |
| `--c-tag-lime-background-color-hover` | `var(--c-lime-2)` | `background-color` |
| `--c-tag-lime-border-color` | `transparent` | `border-color` |
| `--c-tag-lime-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-lime-icon-color` | `var(--c-lime-6)` | `color` |
| `--c-tag-lime-text-color` | `var(--c-lime-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-magenta-background-color` | `var(--c-magenta-1)` | `background-color` |
| `--c-tag-magenta-background-color-hover` | `var(--c-magenta-2)` | `background-color` |
| `--c-tag-magenta-border-color` | `transparent` | `border-color` |
| `--c-tag-magenta-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-magenta-icon-color` | `var(--c-magenta-6)` | `color` |
| `--c-tag-magenta-text-color` | `var(--c-magenta-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-orange-background-color` | `var(--c-orange-1)` | `background-color` |
| `--c-tag-orange-background-color-hover` | `var(--c-orange-2)` | `background-color` |
| `--c-tag-orange-border-color` | `transparent` | `border-color` |
| `--c-tag-orange-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-orange-icon-color` | `var(--c-orange-6)` | `color` |
| `--c-tag-orange-text-color` | `var(--c-orange-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-orangered-background-color` | `var(--c-orangered-1)` | `background-color` |
| `--c-tag-orangered-background-color-hover` | `var(--c-orangered-2)` | `background-color` |
| `--c-tag-orangered-border-color` | `transparent` | `border-color` |
| `--c-tag-orangered-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-orangered-icon-color` | `var(--c-orangered-6)` | `color` |
| `--c-tag-orangered-text-color` | `var(--c-orangered-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-padding-horizontal` | `var(--c-sys-space-4)` | `padding` |
| `--c-tag-padding-vertical` | `0` | `line-height`, `padding` |
| `--c-tag-pinkpurple-background-color` | `var(--c-pinkpurple-1)` | `background-color` |
| `--c-tag-pinkpurple-background-color-hover` | `var(--c-pinkpurple-2)` | `background-color` |
| `--c-tag-pinkpurple-border-color` | `transparent` | `border-color` |
| `--c-tag-pinkpurple-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-pinkpurple-icon-color` | `var(--c-pinkpurple-6)` | `color` |
| `--c-tag-pinkpurple-text-color` | `var(--c-pinkpurple-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-purple-background-color` | `var(--c-purple-1)` | `background-color` |
| `--c-tag-purple-background-color-hover` | `var(--c-purple-2)` | `background-color` |
| `--c-tag-purple-border-color` | `transparent` | `border-color` |
| `--c-tag-purple-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-purple-icon-color` | `var(--c-purple-6)` | `color` |
| `--c-tag-purple-text-color` | `var(--c-purple-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-red-background-color` | `var(--c-red-1)` | `background-color` |
| `--c-tag-red-background-color-hover` | `var(--c-red-2)` | `background-color` |
| `--c-tag-red-border-color` | `transparent` | `border-color` |
| `--c-tag-red-border-color-hover` | `transparent` | `border-color` |
| `--c-tag-red-icon-color` | `var(--c-red-6)` | `color` |
| `--c-tag-red-text-color` | `var(--c-red-6)` | `background-color`, `border`, `border-color`, `color` |
| `--c-tag-size-lg` | `var(--c-size-7)` | `height`, `line-height` |
| `--c-tag-size-lg-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-tag-size-md` | `var(--c-size-6)` | `height`, `line-height` |
| `--c-tag-size-md-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-tag-size-sm` | `var(--c-size-5)` | `height`, `line-height` |
| `--c-tag-size-sm-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-tag-size-xl` | `var(--c-size-8)` | `height`, `line-height` |
| `--c-tag-size-xl-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-tag-size-xs` | `var(--c-size-4)` | `height`, `line-height` |
| `--c-tag-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-tag-status-danger-background-color` | `var(--c-sys-color-status-danger)` | `background-color` |
| `--c-tag-status-danger-text-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-tag-status-info-background-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-tag-status-info-text-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-tag-status-primary-background-color` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-tag-status-primary-text-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-tag-status-secondary-background-color` | `var(--c-sys-color-status-secondary)` | `background-color` |
| `--c-tag-status-secondary-text-color` | `var(--c-sys-color-content-on-secondary)` | `color` |
| `--c-tag-status-success-background-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-tag-status-success-text-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-tag-status-tertiary-background-color` | `var(--c-sys-color-status-tertiary)` | `background-color` |
| `--c-tag-status-tertiary-text-color` | `var(--c-sys-color-content-on-tertiary)` | `color` |
| `--c-tag-status-warning-background-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-tag-status-warning-text-color` | `var(--c-sys-color-content-on-warning)` | `color` |
| `--c-tag-text-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-tag-variant-default-default-background-color` | `var(--c-sys-color-status-default)` | `background-color` |
| `--c-tag-variant-default-default-text-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-tag-variant-outline-default-border-color` | `var(--c-sys-color-border-default)` | `border` |
| `--c-tag-variant-outline-default-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-tag-variant-outline-status-danger-color` | `var(--c-sys-color-content-danger)` | `border`, `color` |
| `--c-tag-variant-outline-status-info-color` | `var(--c-sys-color-content-info)` | `border`, `color` |
| `--c-tag-variant-outline-status-primary-color` | `var(--c-sys-color-content-brand)` | `border`, `color` |
| `--c-tag-variant-outline-status-secondary-color` | `var(--c-sys-color-content-secondary)` | `border`, `color` |
| `--c-tag-variant-outline-status-success-color` | `var(--c-sys-color-content-success)` | `border`, `color` |
| `--c-tag-variant-outline-status-tertiary-color` | `var(--c-sys-color-content-tertiary)` | `border`, `color` |
| `--c-tag-variant-outline-status-warning-color` | `var(--c-sys-color-content-warning)` | `border`, `color` |
| `--c-tag-variant-tonal-status-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-content-danger) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-tag-variant-tonal-status-danger-text-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-tag-variant-tonal-status-info-background-color` | `color-mix(in srgb, var(--c-sys-color-content-info) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-tag-variant-tonal-status-info-text-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-tag-variant-tonal-status-primary-background-color` | `color-mix(in srgb, var(--c-sys-color-content-brand) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-tag-variant-tonal-status-primary-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-tag-variant-tonal-status-secondary-background-color` | `color-mix(in srgb, var(--c-sys-color-content-secondary) var(--c-sys-recipe-tonal-neutral-secondary), transparent)` | `background-color` |
| `--c-tag-variant-tonal-status-secondary-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-tag-variant-tonal-status-success-background-color` | `color-mix(in srgb, var(--c-sys-color-content-success) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-tag-variant-tonal-status-success-text-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-tag-variant-tonal-status-tertiary-background-color` | `color-mix(in srgb, var(--c-sys-color-content-tertiary) var(--c-sys-recipe-tonal-neutral-tertiary), transparent)` | `background-color` |
| `--c-tag-variant-tonal-status-tertiary-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-tag-variant-tonal-status-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-content-warning) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-tag-variant-tonal-status-warning-text-color` | `var(--c-sys-color-content-warning)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-tag-blue-border-color: transparent;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 `prefers-reduced-motion: reduce`；减少动效不会阻止加载状态或关闭事件更新。
