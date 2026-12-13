## Dialog API

从 `@cedar-design/ui-react/dialog` 导入 `Dialog`、`DialogProps` 和 `DialogInstance`。样式入口为 `@cedar-design/ui-react/dialog/style`。

键盘焦点从模态弹层边缘绕回原生同名单选组时，优先落在已选中项；没有选中项时，`Tab` 落在第一个可用单选项，`Shift+Tab` 落在最后一个可用单选项。

### Dialog 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | - | 受控控制对话框可见状态；受控用法在 `onOpenChange` 中更新 `open`。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始可见状态。 |
| `popupContainer` | `PopupContainer` | - | 设置挂载目标，支持选择器、元素和 `false`（原地渲染）。 |
| `zIndex` | `number` | - | 对话框浮层层级（`z-index`）。 |
| `lockScroll` | `boolean` | `true` | 打开期间是否锁定背景滚动。 |
| `unmountOnClose` | `boolean` | `false` | 关闭动画完成后是否卸载对话框内容。 |
| `overlay` | `boolean` | `true` | 是否渲染背景遮罩层。 |
| `overlayClass` | `string` | - | 遮罩层附加类名。 |
| `overlayStyle` | `CSSProperties` | - | 遮罩层行内样式。 |
| `overlayClosable` | `boolean` | `true` | 点击遮罩是否请求关闭；关闭再重新打开后，只有本次打开期间在遮罩上开始的按下才会触发点击关闭。 |
| `overlayAnimationName` | `string` | - | 遮罩过渡动画类名（全屏默认 `'fade-in-standard'`，常规默认 `'fade-modal'`）。 |
| `dialogAnimationName` | `string` | - | 对话框面板过渡类名（全屏默认 `'zoom-in'`，常规默认 `'zoom-modal'`）；`onOpened` 与 `onClosed` 会在面板最长的生效过渡结束后触发。 |
| `escToClose` | `boolean` | `true` | 按下 `Escape` 键是否请求关闭。 |
| `closeOnRouteChange` | `boolean` | `false` | 路由变化时是否自动关闭对话框。 |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger'` | - | 标题语义状态与状态图标。 |
| `simple` | `boolean` | `false` | 是否启用简洁紧凑呈现模式。 |
| `width` | `number \| string` | - | 对话框面板宽度。 |
| `top` | `number \| string` | - | 非垂直居中时距顶部的偏移距离。 |
| `alignCenter` | `boolean` | `true` | 是否在视口内垂直水平居中展示。 |
| `fullscreen` | `boolean` | `false` | 是否铺满全屏展示。 |
| `draggable` | `boolean` | `false` | 非全屏状态下是否允许按住标题栏拖动面板。 |
| `hideTitle` | `boolean` | `false` | 是否隐藏整个头部标题栏。 |
| `closable` | `boolean` | `true` | 是否在标题栏显示关闭图标按钮。 |
| `closeButtonAriaLabel` | `string` | `'Close dialog'` | 右上角纯图标关闭按钮的可访问名称。 |
| `topDivider` | `boolean` | `false` | 标题栏下方是否显示顶部分隔线。 |
| `bottomDivider` | `boolean` | `false` | 底部按钮栏上方是否显示底部分隔线。 |
| `confirmButton` | `boolean` | `true` | 默认底栏中是否显示确认按钮。 |
| `cancelButton` | `boolean` | `true` | 默认底栏中是否显示取消按钮。 |
| `confirmButtonText` | `string` | - | 确认按钮自定义文案。 |
| `cancelButtonText` | `string` | - | 取消按钮自定义文案。 |
| `confirmButtonProps` | `ButtonProps` | - | 透传给确认按钮的 `Button` 属性。 |
| `cancelButtonProps` | `ButtonProps` | - | 透传给取消按钮的 `Button` 属性。 |
| `confirmButtonDisabled` | `boolean` | `false` | 是否禁用确认按钮。 |
| `cancelButtonDisabled` | `boolean` | `false` | 是否禁用取消按钮。 |
| `confirmButtonLoading` | `boolean` | `false` | 确认按钮是否显示加载状态。 |
| `cancelButtonLoading` | `boolean` | `false` | 取消按钮是否显示加载状态。 |
| `titleAlign` | `'start' \| 'center'` | `'center'` | 标题对齐方式。 |
| `messageAlign` | `'left' \| 'center' \| 'right'` | `'left'` | 正文与提示消息文本对齐方式。 |
| `dialogClass` | `string` | - | 对话框外层面板附加类名。 |
| `dialogStyle` | `CSSProperties` | - | 对话框外层面板行内样式。 |
| `bodyClass` | `string` | - | 对话框正文区域附加类名。 |
| `bodyStyle` | `CSSProperties` | - | 对话框正文区域行内样式。 |
| `aria-label` | `string` | - | 可见标题无法提供可访问名称时，为对话框面板指定无障碍名称。 |
| `aria-labelledby` | `string` | - | 关联外部元素 ID 为对话框面板命名。 |
| `ariaLabel` | `string` | - | `aria-label` 的驼峰属性别名。 |
| `beforeClose` | `DialogBeforeClose` | - | 拦截 `confirm`、`cancel` 或 `close` 动作；可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 处理取消。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 对话框标题内容。 |
| `message` | `ReactNode` | 提示消息内容；传入 `children` 时以 `children` 优先。 |
| `children` | `ReactNode` | 对话框主体内容节点。 |
| `footer` | `boolean \| ((actions: DialogFooterActions) => ReactNode)`，默认 `true` | 设为 `false` 隐藏底栏；传入渲染函数时接收均受 `beforeClose` 守卫约束的 `{ confirm, cancel, close }` 操作。 |

### 事件回调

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

### 实例方法

通过 `ref`（类型 `DialogInstance`）调用以下动作控制方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | 触发经过 `beforeClose` 守卫的确认流程。 |
| `cancel` | `(event?: Event) => void` | 触发经过 `beforeClose` 守卫的取消流程。 |
| `close` | `(event?: Event) => void` | 跳过守卫直接关闭当前对话框。 |

### 函数式调用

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
