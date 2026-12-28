## API

通过 `@cedar-design/ui-react/notification` 导入 `Notification` 服务、`NotificationComponent` 组件及相关类型，并加载 `@cedar-design/ui-react/notification/style` 使用组件样式。

### Notification Service

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Notification.default` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示默认状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.info` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示信息状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.success` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示成功状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.warning` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示警告状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.error` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示错误状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.remove` | `(id: string) => void` | 按 ID 请求关闭对应通知并触发关闭回调。 |
| `Notification.clear` | `(position?: NotificationPosition) => void` | 静默清空指定角落的通知队列；省略 `position` 时清空所有角落。 |

### NotificationReturn Methods

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `() => void` | 关闭本次调用创建的通知项并触发其 `onClose` 回调。 |

### NotificationConfig Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `(id: string \| number) => void` | 服务通知关闭时触发，接收当前通知的 ID。 |

### NotificationComponent Props

`NotificationComponent` 直接渲染单个 `li` 通知项，并透传其余原生 `li` 属性。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `variant` | 配置通知表面外观变体。 | `NotificationVariant` | `'standard'` |
| `status` | 通知语义状态。 | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `showIcon` | 是否显示状态图标。 | `boolean` | `true` |
| `closable` | 是否显示关闭按钮。 | `boolean` | `false` |
| `duration` | 自动关闭延时（毫秒），非负数；传入 `0` 表示常驻。服务更新同一 ID 时，显式传入 `duration` 会重新计时。 | `number` | `3000` |
| `resetOnUpdate` | 组件更新时是否重置自动关闭计时器。 | `boolean` | `false` |
| `closeButtonAriaLabel` | 关闭按钮的无障碍名称（`aria-label`）。 | `string` | `'Close notification'` |

### NotificationComponent Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode \| (() => ReactNode)` | 通知标题内容，支持 `ReactNode` 或返回 `ReactNode` 的渲染函数。 |
| `content` | `ReactNode \| (() => ReactNode)` | 通知正文内容，支持 `ReactNode` 或返回 `ReactNode` 的渲染函数。在 `NotificationConfig` 中为必填项。 |
| `footer` | `ReactNode \| (() => ReactNode)` | 通知底部操作或补充内容区，支持 `ReactNode` 或返回 `ReactNode` 的渲染函数。 |
| `icon` | `ReactNode \| (() => ReactNode)` | 自定义状态图标，支持 `ReactNode` 或返回 `ReactNode` 的渲染函数。 |
| `closeIcon` | `ReactNode \| (() => ReactNode)` | 自定义关闭按钮图标内容。 |
| `closeIconElement` | `ReactNode \| (() => ReactNode)` | 自定义完整的关闭图标节点元素。 |

### NotificationComponent Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `() => void` | 组件通知项关闭时触发；组件关闭回调无参数（区别于服务关闭回调接收通知 ID）。 |

### NotificationComponent Methods

`NotificationComponent` 的 `ref`（`NotificationInstance`）指向通知项根 `HTMLLIElement` 元素。

## Types

```ts
import {
  Notification,
  NotificationComponent,
  type NotificationConfig,
  type NotificationContent,
  type NotificationInstance,
  type NotificationMethod,
  type NotificationPosition,
  type NotificationProps,
  type NotificationReturn,
  type NotificationStatus,
  type NotificationVariant,
} from '@cedar-design/ui-react'
```

### NotificationConfig

`NotificationConfig` 支持除 `ref`、`status` 外的 `NotificationComponent` 属性与渲染属性（其中 `content` 为必填），并额外提供以下队列配置：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `id` | 通知唯一标识。同一角落的同 ID 通知会原位更新；通过服务更新同一 ID 时，若传入 `duration` 会重新计时。 | `string` | `-` |
| `position` | 通知弹出的屏幕角落位置。 | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` |
| `contextWrapper` | 包裹该角落通知队列根节点的组件，可为队列提供 React Context。 | `ComponentType<PropsWithChildren>` | `-` |

## CSS Variables

省略 variant 时，面板使用 surface-overlay，正文／标题使用 content-primary，关闭按钮使用 content-secondary，边框使用 border-default。状态图标使用可读 content 状态色；info 使用信息状态色，default 使用中性内容色。颜色变量按状态分组；自定义背景须同时检查内容、图标与关闭按钮。纯文本 action／footer 继承面板正文色；自带样式的插槽内容由业务负责。

wrapper-* 控制列表位置／留白；padding-*、margin-* 控制面板布局；icon-*、title-*、content-* 控制各部分排版；close-* 控制关闭按钮；border-*、box-shadow 控制边框／阴影；transition-* 控制动效；z-index 控制层级。本阶段保留几何与动效默认值。下表列出实际声明，未声明所有历史几何变量均已验证消费。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-notification-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-notification-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-notification-border-style` | `solid` | `border` |
| `--c-notification-border-width` | `var(--c-sys-popup-border-width)` | `border` |
| `--c-notification-box-shadow` | `var(--c-sys-popup-shadow)` | `box-shadow` |
| `--c-notification-close-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-notification-close-icon-font-size` | `12px` | `font-size` |
| `--c-notification-close-icon-hover-size` | `20px` | `height`, `width` |
| `--c-notification-close-icon-right` | `var(--c-sys-space-5)` | `inset-inline-end` |
| `--c-notification-close-icon-top` | `var(--c-sys-space-5)` | `top` |
| `--c-notification-content-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-notification-danger-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-danger-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-notification-danger-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-danger-icon-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-notification-danger-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-default-danger-background-color` | `var(--c-sys-color-status-danger)` | `background-color` |
| `--c-notification-default-default-background-color` | `var(--c-color-black)`<br>`var(--c-gray-9)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-default-default-color` | `var(--c-sys-color-content-on-dark)`<br>`var(--c-sys-color-content-on-bright)` (`:root[cedar-theme='dark']`) | `color` |
| `--c-notification-default-info-background-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-notification-default-success-background-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-notification-default-warning-background-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-notification-footer-margin-top` | `var(--c-sys-space-6)` | `margin-top` |
| `--c-notification-icon-font-size` | `24px` | `font-size` |
| `--c-notification-icon-margin-right` | `var(--c-sys-space-6)` | `padding-inline-end` |
| `--c-notification-info-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-info-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-notification-info-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-info-icon-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-notification-info-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-margin-bottom` | `var(--c-sys-space-7)` | `margin-bottom` |
| `--c-notification-normal-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-normal-border-color` | `var(--c-sys-color-border-default)` | `border` |
| `--c-notification-normal-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-normal-icon-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-normal-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-padding-bottom` | `var(--c-sys-space-7)` | `padding` |
| `--c-notification-padding-left` | `var(--c-sys-space-7)` | `padding`, `width` |
| `--c-notification-padding-right` | `var(--c-sys-space-7)` | `padding`, `width` |
| `--c-notification-padding-top` | `var(--c-sys-space-7)` | `padding` |
| `--c-notification-success-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-success-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-notification-success-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-success-icon-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-notification-success-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-title-font-size` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-notification-title-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-notification-title-margin-bottom` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-notification-tonal-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-danger) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-tonal-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) 8%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-content-on-dark) 12%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-tonal-info-background-color` | `color-mix(in srgb, var(--c-sys-color-status-info) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-info) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-tonal-success-background-color` | `color-mix(in srgb, var(--c-sys-color-status-success) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-success) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-tonal-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) 12%, transparent)`<br>`color-mix(in srgb, var(--c-sys-color-status-warning) 18%, transparent)` (`:root[cedar-theme='dark']`) | `background-color` |
| `--c-notification-transition-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-notification-transition-duration-enter` | `var(--c-transition-duration-4)` | `transition` |
| `--c-notification-transition-duration-leave` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-notification-transition-timing-function` | `var(--c-transition-timing-function-linear)` | `transition` |
| `--c-notification-transition-timing-function-enter` | `var(--c-transition-timing-function-overshoot)` | `transition` |
| `--c-notification-transition-timing-function-leave` | `var(--c-transition-timing-function-standard)` | `transition` |
| `--c-notification-warning-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-notification-warning-border-color` | `var(--c-sys-color-border-default)` | `border-color` |
| `--c-notification-warning-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-warning-icon-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-notification-warning-title-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-notification-width` | `300px` | `width` |
| `--c-notification-wrapper-margin-bottom` | `var(--c-sys-space-7)` | `bottom` |
| `--c-notification-wrapper-margin-left` | `var(--c-sys-space-7)` | `left` |
| `--c-notification-wrapper-margin-right` | `var(--c-sys-space-7)` | `right` |
| `--c-notification-wrapper-margin-top` | `var(--c-sys-space-7)` | `top` |
| `--c-notification-z-index` | `var(--c-z-index-notification)` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-notification-border-radius: var(--c-sys-popup-border-radius);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
