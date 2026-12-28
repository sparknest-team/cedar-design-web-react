## API

从 `@cedar-design/ui-react/dialog` 导入 `Dialog`、`DialogProps` 和 `DialogInstance`。样式入口为 `@cedar-design/ui-react/dialog/style`。

键盘焦点从模态弹层边缘绕回原生同名单选组时，优先落在已选中项；没有选中项时，`Tab` 落在第一个可用单选项，`Shift+Tab` 落在最后一个可用单选项。

### Dialog Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控控制对话框可见状态；受控用法在 `onOpenChange` 中更新 `open`。 | `boolean` | - |
| `defaultOpen` | 非受控初始可见状态。 | `boolean` | `false` |
| `popupContainer` | 设置挂载目标，支持选择器、元素和 `false`（原地渲染）。 | `PopupContainer` | - |
| `zIndex` | 对话框浮层层级（`z-index`）。 | `number` | - |
| `lockScroll` | 打开期间是否锁定背景滚动。 | `boolean` | `true` |
| `unmountOnClose` | 关闭动画完成后是否卸载对话框内容。 | `boolean` | `false` |
| `overlay` | 是否渲染背景遮罩层。 | `boolean` | `true` |
| `overlayClass` | 遮罩层附加类名。 | `string` | - |
| `overlayStyle` | 遮罩层行内样式。 | `CSSProperties` | - |
| `overlayClosable` | 点击遮罩是否请求关闭；关闭再重新打开后，只有本次打开期间在遮罩上开始的按下才会触发点击关闭。 | `boolean` | `true` |
| `overlayAnimationName` | 遮罩过渡动画类名（全屏默认 `'fade-in-standard'`，常规默认 `'fade-modal'`）。 | `string` | - |
| `dialogAnimationName` | 对话框面板过渡类名（全屏默认 `'zoom-in'`，常规默认 `'zoom-modal'`）；`onOpened` 与 `onClosed` 会在面板最长的生效过渡结束后触发。 | `string` | - |
| `escToClose` | 按下 `Escape` 键是否请求关闭。 | `boolean` | `true` |
| `closeOnRouteChange` | 路由变化时是否自动关闭对话框。 | `boolean` | `false` |
| `status` | 标题语义状态与状态图标。 | `'info' \| 'success' \| 'warning' \| 'danger'` | - |
| `simple` | 是否启用简洁紧凑呈现模式。 | `boolean` | `false` |
| `width` | 对话框面板宽度。 | `number \| string` | - |
| `top` | 非垂直居中时距顶部的偏移距离。 | `number \| string` | - |
| `alignCenter` | 是否在视口内垂直水平居中展示。 | `boolean` | `true` |
| `fullscreen` | 是否铺满全屏展示。 | `boolean` | `false` |
| `draggable` | 非全屏状态下是否允许按住标题栏拖动面板。 | `boolean` | `false` |
| `hideTitle` | 是否隐藏整个头部标题栏。 | `boolean` | `false` |
| `closable` | 是否在标题栏显示关闭图标按钮。 | `boolean` | `true` |
| `closeButtonAriaLabel` | 右上角纯图标关闭按钮的可访问名称。 | `string` | `'Close dialog'` |
| `topDivider` | 标题栏下方是否显示顶部分隔线。 | `boolean` | `false` |
| `bottomDivider` | 底部按钮栏上方是否显示底部分隔线。 | `boolean` | `false` |
| `flush` | 常规模式下取消正文区域内边距（保留标题栏与底部按钮栏内边距）。 | `boolean` | `false` |
| `confirmButton` | 默认底栏中是否显示确认按钮。 | `boolean` | `true` |
| `cancelButton` | 默认底栏中是否显示取消按钮。 | `boolean` | `true` |
| `confirmButtonText` | 确认按钮自定义文案。 | `string` | - |
| `cancelButtonText` | 取消按钮自定义文案。 | `string` | - |
| `confirmButtonProps` | 透传给确认按钮的 `Button` 属性。 | `ButtonProps` | - |
| `cancelButtonProps` | 透传给取消按钮的 `Button` 属性。 | `ButtonProps` | - |
| `confirmButtonDisabled` | 是否禁用确认按钮。 | `boolean` | `false` |
| `cancelButtonDisabled` | 是否禁用取消按钮。 | `boolean` | `false` |
| `confirmButtonLoading` | 确认按钮是否显示加载状态。 | `boolean` | `false` |
| `cancelButtonLoading` | 取消按钮是否显示加载状态。 | `boolean` | `false` |
| `titleAlign` | 标题对齐方式。 | `'start' \| 'center'` | `'center'` |
| `messageAlign` | 正文与提示消息文本对齐方式。 | `'left' \| 'center' \| 'right'` | `'left'` |
| `dialogClass` | 对话框外层面板附加类名。 | `string` | - |
| `dialogStyle` | 对话框外层面板行内样式。 | `CSSProperties` | - |
| `bodyClass` | 对话框正文区域附加类名。 | `string` | - |
| `bodyStyle` | 对话框正文区域行内样式。 | `CSSProperties` | - |
| `aria-label` | 可见标题无法提供可访问名称时，为对话框面板指定无障碍名称。 | `string` | - |
| `aria-labelledby` | 关联外部元素 ID 为对话框面板命名。 | `string` | - |
| `ariaLabel` | `aria-label` 的驼峰属性别名。 | `string` | - |
| `beforeClose` | 拦截 `confirm`、`cancel` 或 `close` 动作；可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 处理取消。 | `DialogBeforeClose` | - |

### Dialog Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 对话框标题内容。 |
| `message` | `ReactNode` | 提示消息内容；传入 `children` 时以 `children` 优先。 |
| `children` | `ReactNode` | 对话框主体内容节点。 |
| `footer` | `boolean \| ((actions: DialogFooterActions) => ReactNode)`，默认 `true` | 设为 `false` 隐藏底栏；传入渲染函数时接收均受 `beforeClose` 守卫约束的 `{ confirm, cancel, close }` 操作。 |

### Dialog Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 对话框请求更新可见状态时触发。 |
| `onOpen` | `() => void` | 打开动画开始时触发。 |
| `onOpened` | `() => void` | 打开过渡动画结束时触发。 |
| `onClose` | `() => void` | 关闭动作开始时触发。 |
| `onClosed` | `() => void` | 关闭过渡动画结束时触发。 |
| `onConfirm` | `(event: Event) => void` | 确认动作经守卫放行后、正式发出关闭请求前触发；若回调内关闭并重新打开弹层，新打开的弹层保持可见。 |
| `onCancel` | `(event: Event) => void` | 取消动作经守卫放行后、正式发出关闭请求前触发；若回调内关闭并重新打开弹层，新打开的弹层保持可见。 |
| `onGuardError` | `(error: unknown, action: DialogAction) => void` | `beforeClose` 守卫抛出异常或返回被拒绝的 `Promise` 时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 按下 `Escape` 键时触发。 |
| `onClickOverlay` | `(event: Event) => void` | 点击背景遮罩层时触发。 |

### Dialog Methods

通过 `ref`（类型 `DialogInstance`）调用以下动作控制方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | 触发经过 `beforeClose` 守卫的确认流程。 |
| `cancel` | `(event?: Event) => void` | 触发经过 `beforeClose` 守卫的取消流程。 |
| `close` | `(event?: Event) => void` | 跳过守卫直接关闭当前对话框。 |

### Dialog Service

各弹窗服务方法均接收消息字符串或 `DialogConfig`，返回同时带有控制句柄方法的 `Promise<DialogAction | void>`（在动作确定时解析为 `'confirm'`、`'cancel'` 或 `'close'`；如需等待离场动画结束请使用 `onClosed`）。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Dialog.open` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开通用服务对话框。 |
| `Dialog.confirm` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开预设 `type: 'warning'` 的确认对话框。 |
| `Dialog.alert` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开隐藏取消按钮且默认禁用遮罩与 `Escape` 关闭的警告框。 |
| `Dialog.info` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开 `info` 状态单按钮提示对话框。 |
| `Dialog.success` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开 `success` 状态单按钮提示对话框。 |
| `Dialog.warning` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开 `warning` 状态单按钮提示对话框。 |
| `Dialog.error` | `(config?: string \| DialogConfig) => DialogReturn & Promise<DialogAction \| void>` | 打开 `error` 状态单按钮提示对话框。 |
| `Dialog.close` | `() => void` | 直接关闭最近一次打开的服务对话框。 |
| `Dialog.setDefaultOptions` | `(options: DialogConfig) => void` | 设置后续函数式弹窗的全局默认配置。 |
| `Dialog.resetDefaultOptions` | `() => void` | 重置清除函数式弹窗的全局默认配置。 |
| `handle.update` | `(config: DialogUpdateConfig) => void` | 在返回句柄上动态更新当前已打开的服务对话框属性。 |
| `handle.close` | `() => void` | 在返回句柄上直接关闭该指定服务对话框实例。 |

## Types

```ts
import {
  Dialog,
  type DialogAction,
  type DialogBeforeClose,
  type DialogBeforeHookContext,
  type DialogBeforeHookDone,
  type DialogConfig,
  type DialogInstance,
  type DialogMessageAlign,
  type DialogMethod,
  type DialogProps,
  type DialogRenderContent,
  type DialogReturn,
  type DialogService,
  type DialogStatus,
  type DialogTitleAlign,
  type DialogUpdateConfig,
} from '@cedar-design/ui-react'
```

```ts
export type DialogMessageAlign = NonNullable<import("./DialogPanel").DialogPanelProps["messageAlign"]>
export type DialogTitleAlign = NonNullable<import("./DialogPanel").DialogPanelProps["titleAlign"]>
export type DialogStatus = (typeof dialogStatuses)[number]
```

## CSS Variables

普通和简洁模式随内容自然撑开，最大高度为 `90dvh`（不支持时回退 `90vh`）。超出时仅正文滚动，标题和操作区保持可见。通过 `--c-dialog-max-height` 或 `dialogStyle.maxHeight` 覆盖；全屏模式使用完整视口高度。非居中模式的默认顶部偏移限制在 `5dvh`（回退 `5vh`）以内；显式 `top` 仍由使用方控制。

Dialog 的公开颜色变量与 Maple 同义：`--c-dialog-background-color` 表示浮层背景（`surface-raised`），`--c-dialog-overlay-background-color` 表示遮罩，`--c-dialog-title-text-color` 和 `--c-dialog-content-text-color` 表示主要内容，`--c-dialog-close-button-color` 表示次要操作；`--c-dialog-status-{info|success|warning|danger}-color` 对应可读状态内容色（content-info/success/warning/danger），不是状态填充色。业务主题优先覆盖这些组件变量，跨组件主题则覆盖相应的 system 变量。边框、宽度、间距和布局仍遵循桌面端规格。

遮罩通过 Dialog 组件变量消费 `sys-color-scrim`；Dialog 的遮罩颜色由自身变量控制。实例遮罩变量可放在 `overlayStyle` 上；放在面板 `dialogStyle` 上的变量不会继承给兄弟遮罩节点。显式 `overlayStyle.backgroundColor` 优先。Portal 场景需要在实际 DOM 祖先作用域设置变量。暗色主题继承同一套颜色语义；几何保留平台差异。状态图标使用可读的 content 状态色。

变量按用途分组：background／overlay-background 是面板与遮罩；border-* 是面板或分隔线边框；title-* 是标题排版；content-* 是正文排版；actions-* 是操作区；close-button-* 是关闭按钮；status-* 是语义图标；simple-*／fullscreen-* 是对应模式的尺寸；animation-* 是入退场动效。width／margin-top 控制常规面板布局。内部拖动与定位变量不构成公开定制入口。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-dialog-actions-button-gap` | `var(--c-sys-space-6)` | `margin-inline-start` |
| `--c-dialog-actions-padding` | `var(--c-sys-space-7) var(--c-sys-space-8)` | `padding` |
| `--c-dialog-animation-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-dialog-animation-easing` | `var(--c-sys-motion-easing-standard)` | `transition` |
| `--c-dialog-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-dialog-background-color` | `var(--c-sys-color-surface-raised)` | `background-color` |
| `--c-dialog-border-color` | `var(--c-sys-popup-border-color)` | `border-bottom`, `border-top` |
| `--c-dialog-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-dialog-border-width` | `var(--c-sys-popup-border-width)` | `border-bottom`, `border-top` |
| `--c-dialog-box-shadow` | `var(--c-sys-shadow-lg)` | `box-shadow` |
| `--c-dialog-close-button-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-dialog-close-button-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-dialog-close-button-inset-inline-end` | `var(--c-sys-space-7)` | `inset-inline-end` |
| `--c-dialog-close-button-size` | `32px` | `height`, `width` |
| `--c-dialog-content-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-dialog-content-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-dialog-content-padding` | `28px var(--c-sys-space-8)` | `padding` |
| `--c-dialog-content-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-dialog-fullscreen-height` | `100vh`<br>`100dvh` | `height` |
| `--c-dialog-fullscreen-width` | `100vw` | `width` |
| `--c-dialog-margin-top` | `min(100px, 5vh)`<br>`min(100px, 5dvh)` | `top` |
| `--c-dialog-max-height` | `90vh`<br>`90dvh` | `max-height` |
| `--c-dialog-overlay-background-color` | `var(--c-sys-color-scrim)` | `background-color` |
| `--c-dialog-simple-actions-gap` | `32px` | `margin-top` |
| `--c-dialog-simple-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-dialog-simple-content-gap` | `28px` | `margin-bottom` |
| `--c-dialog-simple-padding` | `28px 32px 32px` | `padding` |
| `--c-dialog-simple-width` | `400px` | `width` |
| `--c-dialog-status-danger-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-dialog-status-icon-gap` | `var(--c-sys-space-5)` | `margin-inline-end` |
| `--c-dialog-status-icon-size` | `18px` | `font-size` |
| `--c-dialog-status-info-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-dialog-status-success-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-dialog-status-warning-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-dialog-title-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-dialog-title-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-dialog-title-justify` | `center` | `justify-content` |
| `--c-dialog-title-min-height` | `48px` | `min-height` |
| `--c-dialog-title-padding` | `0 var(--c-sys-space-8)` | `padding` |
| `--c-dialog-title-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-dialog-width` | `520px` | `width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-dialog-actions-button-gap: var(--c-sys-space-6);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
