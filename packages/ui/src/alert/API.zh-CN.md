## API

从 `@cedar-design/ui-react/alert` 导入 `Alert`、`AlertProps`、`AlertInstance`、`AlertStatus` 和 `AlertVariant`，从 `@cedar-design/ui-react/alert/style` 导入样式。

### Alert Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 提示语义状态色。 | `'info' \| 'success' \| 'warning' \| 'danger' \| 'default'` | `'info'` |
| `variant` | 提示框视觉变体。 | `'standard' \| 'default' \| 'text' \| 'outline' \| 'tonal'` | `'standard'` |
| `message` | 纯文本提示内容；同时传入 `children` 时优先渲染 `children`。 | `string` | - |
| `showIcon` | 是否显示状态图标。 | `boolean` | `true` |
| `closable` | 是否启用关闭控件；关闭控件支持 `Enter` 与空格键操作。 | `boolean` | `false` |
| `banner` | 是否启用顶部公告横幅布局。 | `boolean` | `false` |
| `center` | 是否将内容居中对齐。 | `boolean` | `false` |
| `color` | 自定义提示框背景色。 | `string` | - |
| `elevation` | 阴影投影层级；设为 `true` 时使用默认投影层级，也可指定具体数值，设为 `false` 时不显示投影。 | `boolean \| number` | `false` |

### Alert Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 提示标题内容。 |
| `children` | `ReactNode` | 自定义提示正文内容，优先级高于 `message`。 |
| `icon` | `ReactNode` | 自定义状态图标（在 `showIcon` 为 `true` 时替换内置状态图标）。 |
| `action` | `ReactNode` | 右侧自定义操作区域内容。 |
| `closeIcon` | `ReactNode` | 自定义关闭按钮图标（在 `closable` 为 `true` 时生效）。 |

### Alert Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLDivElement>) => void` | 关闭动作开始时调用一次。 |
| `onClosed` | `() => void` | 离场动画完成并移除提示节点后调用；无过渡动画时直接完成离场。关闭卸载后如需再次展示，请重新挂载新的 `Alert`。 |

### Alert Methods

`ref`（类型 `AlertInstance`，即 `HTMLDivElement`）在 `Alert` 挂载期间指向其根 `div` 元素。

## Types

```ts
import {
  Alert,
  type AlertInstance,
  type AlertProps,
  type AlertStatus,
  type AlertVariant,
} from '@cedar-design/ui-react'
```

```ts
export type AlertStatus = "info" | "success" | "warning" | "danger" | "default"
export type AlertVariant = SurfaceVariant
export type AlertInstance = HTMLDivElement
```

## CSS Variables

参见 `style/token.less`，所有变量以 `--c-alert-` 为前缀。覆盖示例：

```css
:root {
  --c-alert-padding-vertical: 12px;
  --c-alert-padding-horizontal: 20px;
}
```

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-alert-action-margin-left` | `var(--c-sys-space-5)` | `margin-inline-start` |
| `--c-alert-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-alert-border-width` | `var(--c-sys-border-width)` | `border` |
| `--c-alert-box-shadow` | `none` | `box-shadow` |
| `--c-alert-close-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-alert-close-margin-left` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-alert-default-danger-background-color` | `var(--c-sys-color-status-danger)` | `background-color` |
| `--c-alert-default-default-background-color` | `var(--c-sys-color-status-default)` | `background-color` |
| `--c-alert-default-default-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-alert-default-info-background-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-alert-default-solid-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-alert-default-success-background-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-alert-default-warning-background-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-alert-font-size-content` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-alert-font-size-title` | `var(--c-sys-font-size-lg)` | `font-size`, `min-height` |
| `--c-alert-font-weight-title` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-alert-icon-margin-right` | `var(--c-sys-space-4)` | `margin-inline-end` |
| `--c-alert-icon-size` | `16px` | `font-size` |
| `--c-alert-line-height` | `1.5715` | `line-height` |
| `--c-alert-line-height-title` | `1.5` | `line-height`, `min-height` |
| `--c-alert-outline-danger-border` | `var(--c-sys-color-status-danger)` | `border-color` |
| `--c-alert-outline-danger-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-danger-icon` | `var(--c-sys-color-status-danger)` | `color` |
| `--c-alert-outline-danger-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-outline-default-border` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-alert-outline-default-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-default-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-default-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-outline-info-border` | `var(--c-sys-color-status-info)` | `border-color` |
| `--c-alert-outline-info-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-info-icon` | `var(--c-sys-color-status-info)` | `color` |
| `--c-alert-outline-info-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-outline-success-border` | `var(--c-sys-color-status-success)` | `border-color` |
| `--c-alert-outline-success-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-success-icon` | `var(--c-sys-color-status-success)` | `color` |
| `--c-alert-outline-success-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-outline-warning-border` | `var(--c-sys-color-status-warning)` | `border-color` |
| `--c-alert-outline-warning-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-outline-warning-icon` | `var(--c-sys-color-status-warning)` | `color` |
| `--c-alert-outline-warning-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-alert-padding-horizontal-with-title` | `var(--c-sys-space-6)` | `padding` |
| `--c-alert-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-alert-padding-vertical-with-title` | `var(--c-sys-space-6)` | `padding` |
| `--c-alert-standard-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-danger-border` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color` |
| `--c-alert-standard-danger-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-danger-icon` | `var(--c-sys-color-status-danger)` | `color` |
| `--c-alert-standard-danger-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-standard-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) 5%, var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-default-border` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-alert-standard-default-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-default-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-default-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-standard-info-background-color` | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-info-border` | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color` |
| `--c-alert-standard-info-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-info-icon` | `var(--c-sys-color-status-info)` | `color` |
| `--c-alert-standard-info-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-standard-success-background-color` | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-success-border` | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color` |
| `--c-alert-standard-success-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-success-icon` | `var(--c-sys-color-status-success)` | `color` |
| `--c-alert-standard-success-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-standard-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-standard-background-mix), var(--c-sys-color-surface-default))` | `background-color` |
| `--c-alert-standard-warning-border` | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-standard-border-mix), var(--c-sys-color-surface-default))` | `border-color` |
| `--c-alert-standard-warning-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-standard-warning-icon` | `var(--c-sys-color-status-warning)` | `color` |
| `--c-alert-standard-warning-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-title-margin-bottom` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-alert-tonal-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-alert-tonal-danger-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-danger-icon` | `var(--c-sys-color-status-danger)` | `color` |
| `--c-alert-tonal-danger-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-tonal-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) var(--c-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--c-alert-tonal-default-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-default-icon` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-default-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-tonal-info-background-color` | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-alert-tonal-info-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-info-icon` | `var(--c-sys-color-status-info)` | `color` |
| `--c-alert-tonal-info-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-tonal-success-background-color` | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-alert-tonal-success-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-success-icon` | `var(--c-sys-color-status-success)` | `color` |
| `--c-alert-tonal-success-title` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-alert-tonal-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-alert-tonal-warning-content` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-alert-tonal-warning-icon` | `var(--c-sys-color-status-warning)` | `color` |
| `--c-alert-tonal-warning-title` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-alert-border-radius: var(--c-sys-radius-md);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 `prefers-reduced-motion: reduce`；减少动效不会阻止加载状态或关闭事件更新。
