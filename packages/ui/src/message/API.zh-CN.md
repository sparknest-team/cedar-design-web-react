## API

从 `@cedar-design/ui-react/message` 导入 `Message`，从 `@cedar-design/ui-react/message/style` 导入样式。声明式组件挂载在 `Message.Component`（或命名导出 `MessageComponent`）上。

### MessageComponent Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控控制提示打开状态。打开期间，关闭按钮和定时器通过 `onOpenChange` 请求置为 `false`；`open` 变为 `false` 后，退出动画期间不会再次发出关闭请求。退场消息会从辅助技术中隐藏，消息内的操作在重新打开前无法触发。 | `boolean` | `false` |
| `duration` | 自动关闭时长（有限非负毫秒值）；设为 `0` 时常驻不自动关闭。非法值同样会保持提示打开，并在开发环境输出警告。 | `number` | `3000` |
| `pauseOnHover` | 指针悬停时暂停自动关闭倒计时并保留剩余时间；切换挂载容器后，若指针未悬停在消息上，倒计时会继续进行。 | `boolean` | `false` |
| `resetOnUpdate` | 是否允许在更新或调用 `restartTimer()` 时按当前 `duration` 重置倒计时。 | `boolean` | `false` |
| `position` | 提示展示位置。 | `'top' \| 'center' \| 'bottom'` | `'top'` |
| `popupContainer` | 挂载容器（支持选择器或 DOM 元素）；传 `false` 时就地内联渲染。 | `string \| HTMLElement \| false` | - |
| `status` | 提示语义状态。 | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `variant` | 提示表面视觉变体。 | `MessageVariant`（`SurfaceVariant`） | `'default'` |
| `loading` | 是否显示加载旋转图标。 | `boolean` | `false` |
| `showIcon` | 是否显示状态或加载图标。 | `boolean` | `true` |
| `closable` | 是否显示关闭按钮。 | `boolean` | `false` |
| `closeButtonAriaLabel` | 关闭按钮的无障碍名称。 | `string` | `'Close message'` |
| `overlay` | 是否在提示后方显示可选遮罩层。 | `boolean` | `false` |
| `overlayClass` | 遮罩层自定义类名。 | `string` | - |
| `overlayStyle` | 遮罩层自定义内联样式。 | `CSSProperties` | - |

### MessageComponent Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式组件子内容；同时传入 `children` 与 `content` 时优先渲染 `children`。 |
| `content` | `ReactNode \| (() => ReactNode)` | 提示正文内容或无参渲染函数。 |
| `icon` | `ReactNode \| (() => ReactNode)` | 自定义前置图标节点或无参渲染函数。 |
| `action` | `ReactNode \| (() => ReactNode)` | 提示右侧相邻操作区域节点或无参渲染函数。 |

### MessageComponent Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 打开期间点击关闭按钮或倒计时结束时触发，请求将状态置为 `false`。 |
| `onOpen` | `() => void` | 提示开始打开时触发。 |
| `onOpened` | `() => void` | 提示打开过渡完成时触发。 |
| `onClose` | `() => void` | 提示开始关闭时触发。 |
| `onClosed` | `() => void` | 提示关闭过渡完成时触发。 |

### MessageComponent Methods

通过组件 `ref`（类型 `MessageInstance`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `restartTimer` | `() => void` | 在组件处于打开状态且启用 `resetOnUpdate` 时，重置自动关闭倒计时。 |

### Message Service

调用弹出方法均接收配置对象或纯文本字符串，并返回句柄 `MessageReturn`（`{ close: () => void }`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Message` | `(options?: MessageOptions \| string) => MessageReturn` | 按传入配置或字符串发出全局提示，返回带 `close()` 的控制句柄。 |
| `Message.primary` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status: 'primary'` 的品牌主题提示。 |
| `Message.info` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status: 'info'` 的信息提示。 |
| `Message.success` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status: 'success'` 的成功提示。 |
| `Message.warning` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status: 'warning'` 的警告提示。 |
| `Message.error` | `(options?: MessageOptions \| string) => MessageReturn` | 发出 `status: 'danger'` 的错误提示。 |
| `Message.loading` | `(options?: MessageOptions \| string) => MessageReturn` | 发出加载态提示（`loading: true`）；未显式传入 `duration` 时默认设为 `0`（常驻提示）。 |
| `Message.clear` | `(position?: MessagePosition) => void` | 关闭指定位置（`'top'`、`'center'` 或 `'bottom'`）或所有位置的活动提示。 |
| `Message.setDefaultOptions` | `(options: MessageOptions) => void` | 为后续命令式服务调用设置默认配置项。 |
| `Message.resetDefaultOptions` | `() => void` | 将后续命令式服务调用的默认配置重置回初始值。 |

## Types

```ts
import {
  MessageComponent,
  Message,
  type MessageConfig,
  type MessageContent,
  type MessageInstance,
  type MessageItem,
  type MessageMethod,
  type MessageOptions,
  type MessagePosition,
  type MessageProps,
  type MessageReturn,
  type MessageStatus,
  type MessageVariant,
} from '@cedar-design/ui-react'
```

### MessageOptions

命令式服务配置 `MessageOptions` 继承除 `ref` 外的 `Message.Component` 属性与渲染属性（服务调用中 `popupContainer` 默认挂载至 `document.body`），并额外支持以下字段与带 `id` 的关闭回调。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `id` | 提示唯一标识；在同一挂载容器和同一 `position` 下复用相同 `id` 会原地更新该条提示（启用 `resetOnUpdate` 时一并重置计时器）。 | `string \| number` | - |
| `contextWrapper` | 包裹服务宿主渲染树的可选 React 上下文容器组件。 | `ComponentType<PropsWithChildren>` | - |
| `onClose` | 服务提示开始关闭时触发，接收当前提示的 `id`。 | `(id: string \| number) => void` | - |
| `onClosed` | 服务提示关闭动画结束并移除后触发，接收当前提示的 `id`。 | `(id: string \| number) => void` | - |

## CSS Variables

颜色命名为 `--c-message-{variant}-{status}-{bg|content-color|icon-color|border-color|close-color}`。bg 控制面板底，content-color 控制正文与未单独设色的 action，icon-color 控制状态图标，border-color 控制边线，close-color 控制关闭按钮。自定义背景时需要同时验证三个前景。几何变量保留端侧密度，不要求两端强行同值。变量必须作用于实际 Portal 容器祖先。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-message-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-message-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-message-border-style` | `solid` | `border` |
| `--c-message-border-width` | `var(--c-sys-popup-border-width)` | `border` |
| `--c-message-box-shadow` | `var(--c-sys-popup-shadow)` | `box-shadow` |
| `--c-message-close-button-margin-left` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-message-close-icon-font-size` | `12px` | `font-size` |
| `--c-message-close-icon-hover-opacity` | `0.08` | `opacity` |
| `--c-message-close-icon-hover-size` | `20px` | `height`, `width` |
| `--c-message-content-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-message-default-danger-background-color` | `var(--c-sys-color-status-danger)` | `background-color` |
| `--c-message-default-danger-border-color` | `transparent` | `border-color` |
| `--c-message-default-danger-close-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-message-default-danger-content-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-message-default-danger-icon-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-message-default-default-background-color` | `var(--c-sys-color-status-default)` | `background-color` |
| `--c-message-default-default-border-color` | `transparent` | `border-color` |
| `--c-message-default-default-close-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-message-default-default-content-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-message-default-default-icon-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-message-default-info-background-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-message-default-info-border-color` | `transparent` | `border-color` |
| `--c-message-default-info-close-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-message-default-info-content-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-message-default-info-icon-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-message-default-primary-background-color` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-message-default-primary-border-color` | `transparent` | `border-color` |
| `--c-message-default-primary-close-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-message-default-primary-content-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-message-default-primary-icon-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-message-default-success-background-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-message-default-success-border-color` | `transparent` | `border-color` |
| `--c-message-default-success-close-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-message-default-success-content-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-message-default-success-icon-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-message-default-warning-background-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-message-default-warning-border-color` | `transparent` | `border-color` |
| `--c-message-default-warning-close-color` | `var(--c-sys-color-content-on-warning)` | `color` |
| `--c-message-default-warning-content-color` | `var(--c-sys-color-content-on-warning)` | `color` |
| `--c-message-default-warning-icon-color` | `var(--c-sys-color-content-on-warning)` | `color` |
| `--c-message-icon-font-size` | `20px` | `font-size` |
| `--c-message-icon-margin-right` | `var(--c-sys-space-4)` | `margin-inline-end`, `margin-inline-start` |
| `--c-message-margin-bottom` | `var(--c-sys-space-6)` | `margin-bottom` |
| `--c-message-padding-bottom` | `var(--c-spacing-5)` | `padding` |
| `--c-message-padding-left` | `var(--c-sys-space-6)` | `padding` |
| `--c-message-padding-right` | `var(--c-sys-space-6)` | `padding` |
| `--c-message-padding-top` | `var(--c-spacing-5)` | `padding` |
| `--c-message-text-danger-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-message-text-danger-border-color` | `transparent` | `border-color` |
| `--c-message-text-danger-close-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-message-text-danger-content-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-message-text-danger-icon-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-message-text-default-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-message-text-default-border-color` | `transparent` | `border-color` |
| `--c-message-text-default-close-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-text-default-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-text-default-icon-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-text-info-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-message-text-info-border-color` | `transparent` | `border-color` |
| `--c-message-text-info-close-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-message-text-info-content-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-message-text-info-icon-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-message-text-primary-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-message-text-primary-border-color` | `transparent` | `border-color` |
| `--c-message-text-primary-close-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-message-text-primary-content-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-message-text-primary-icon-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-message-text-success-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-message-text-success-border-color` | `transparent` | `border-color` |
| `--c-message-text-success-close-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-message-text-success-content-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-message-text-success-icon-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-message-text-warning-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-message-text-warning-border-color` | `transparent` | `border-color` |
| `--c-message-text-warning-close-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-message-text-warning-content-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-message-text-warning-icon-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-message-tonal-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-message-tonal-danger-border-color` | `transparent` | `border-color` |
| `--c-message-tonal-danger-close-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-danger-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-danger-icon-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-message-tonal-default-background-color` | `color-mix(in srgb, var(--c-sys-color-content-primary) var(--c-sys-recipe-tonal-neutral-default), transparent)` | `background-color` |
| `--c-message-tonal-default-border-color` | `transparent` | `border-color` |
| `--c-message-tonal-default-close-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-default-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-default-icon-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-info-background-color` | `color-mix(in srgb, var(--c-sys-color-status-info) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-message-tonal-info-border-color` | `transparent` | `border-color` |
| `--c-message-tonal-info-close-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-info-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-info-icon-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-message-tonal-primary-background-color` | `color-mix(in srgb, var(--c-sys-color-action-primary) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-message-tonal-primary-border-color` | `transparent` | `border-color` |
| `--c-message-tonal-primary-close-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-primary-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-primary-icon-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-message-tonal-success-background-color` | `color-mix(in srgb, var(--c-sys-color-status-success) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-message-tonal-success-border-color` | `transparent` | `border-color` |
| `--c-message-tonal-success-close-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-success-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-success-icon-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-message-tonal-warning-background-color` | `color-mix(in srgb, var(--c-sys-color-status-warning) var(--c-sys-recipe-tonal-mix), transparent)` | `background-color` |
| `--c-message-tonal-warning-border-color` | `transparent` | `border-color` |
| `--c-message-tonal-warning-close-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-warning-content-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-message-tonal-warning-icon-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-message-transition-duration` | `var(--c-sys-motion-duration-fast)` | `animation`, `transition` |
| `--c-message-transition-duration-icon` | `var(--c-transition-duration-4)` | `animation` |
| `--c-message-transition-timing-function` | `var(--c-transition-timing-function-linear)` | `animation`, `transition` |
| `--c-message-transition-timing-function-icon` | `var(--c-transition-timing-function-overshoot)` | `animation` |
| `--c-message-wrapper-margin-bottom` | `var(--c-spacing-12)` | `bottom` |
| `--c-message-wrapper-margin-top` | `var(--c-spacing-12)` | `top` |
| `--c-message-wrapper-padding-horizontal` | `var(--c-spacing-5)` | `padding` |
| `--c-message-z-index` | `var(--c-z-index-message)` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-message-border-radius: var(--c-sys-popup-border-radius);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
