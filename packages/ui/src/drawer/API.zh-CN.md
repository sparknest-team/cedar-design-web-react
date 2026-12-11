## Drawer API

从 `@cedar-design/ui-react/drawer` 导入 `Drawer`、`DrawerProps` 和 `DrawerInstance`。样式入口为 `@cedar-design/ui-react/drawer/style`。

键盘焦点从抽屉弹层边缘绕回原生同名单选组时，优先落在已选中项；没有选中项时，`Tab` 落在第一个可用单选项，`Shift+Tab` 落在最后一个可用单选项。

### Drawer 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | - | 受控控制抽屉可见状态；受控用法在 `onOpenChange` 中更新 `open`。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始可见状态。 |
| `placement` | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` | 抽屉滑出方位；左右抽屉使用 `width`，上下抽屉使用 `height`。 |
| `width` | `number \| string` | `250` | 左右方位抽屉面板宽度。 |
| `height` | `number \| string` | `250` | 上下方位抽屉面板高度。 |
| `popupContainer` | `PopupContainer` | - | 设置挂载目标，支持选择器、元素和 `false`（原地渲染）。 |
| `zIndex` | `number` | - | 抽屉浮层层级（`z-index`）。 |
| `lockScroll` | `boolean` | `true` | 打开期间是否锁定背景页面滚动。 |
| `unmountOnClose` | `boolean` | `false` | 关闭动画结束后是否卸载抽屉内容。 |
| `overlay` | `boolean` | `true` | 是否显示背景遮罩层。 |
| `overlayClass` | `string` | - | 遮罩层附加类名。 |
| `overlayStyle` | `CSSProperties` | - | 遮罩层行内样式。 |
| `overlayClosable` | `boolean` | `true` | 点击遮罩是否请求关闭；关闭再重新打开后，只有本次打开期间在遮罩上开始的按下才会触发点击关闭。 |
| `overlayAnimationName` | `string` | `'fade-drawer'` | 遮罩过渡动画类名。 |
| `escToClose` | `boolean` | `true` | 按下 `Escape` 键是否请求关闭。 |
| `closeOnRouteChange` | `boolean` | `false` | 路由变化时是否自动关闭抽屉。 |
| `closable` | `boolean` | `true` | 默认页头中是否显示关闭按钮。 |
| `closeButtonAriaLabel` | `string` | `'Close drawer'` | 默认页头关闭按钮的可访问名称。 |
| `topDivider` | `boolean` | `false` | 页头下方是否显示顶部分隔线。 |
| `bottomDivider` | `boolean` | `false` | 页脚上方是否显示底部分隔线。 |
| `cancelButton` | `boolean` | `true` | 默认底栏中是否包含取消按钮。 |
| `confirmButtonText` | `string` | - | 确认按钮自定义文案。 |
| `cancelButtonText` | `string` | - | 取消按钮自定义文案。 |
| `confirmButtonProps` | `ButtonProps` | - | 透传给确认按钮的 `Button` 属性。 |
| `cancelButtonProps` | `ButtonProps` | - | 透传给取消按钮的 `Button` 属性。 |
| `confirmButtonDisabled` | `boolean` | `false` | 是否禁用确认按钮。 |
| `cancelButtonDisabled` | `boolean` | `false` | 是否禁用取消按钮。 |
| `confirmButtonLoading` | `boolean` | `false` | 确认按钮是否处于加载状态。 |
| `cancelButtonLoading` | `boolean` | `false` | 取消按钮是否处于加载状态。 |
| `drawerClass` | `string` | - | 抽屉面板附加类名。 |
| `drawerStyle` | `CSSProperties` | - | 抽屉面板行内样式。 |
| `bodyClass` | `string` | - | 抽屉正文区域附加类名。 |
| `bodyStyle` | `CSSProperties` | - | 抽屉正文区域行内样式。 |
| `aria-label` | `string` | - | 自定义或隐藏页头时，为抽屉提供可访问名称。 |
| `aria-labelledby` | `string` | - | 关联外部元素 ID 为抽屉命名。 |
| `ariaLabel` | `string` | - | `aria-label` 的驼峰属性别名。 |
| `beforeClose` | `DrawerBeforeClose` | - | 拦截 `confirm`、`cancel` 或 `close` 动作；守卫可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 处理取消。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `header` | `boolean \| ReactNode`，默认 `true` | 传 `false` 隐藏页头，传 `true` 显示包含 `title` 与关闭按钮的默认页头，或传入自定义节点替换页头。 |
| `title` | `ReactNode` | 默认页头中的标题内容。 |
| `children` | `ReactNode` | 抽屉主体正文内容。 |
| `footer` | `boolean \| ((actions: DialogFooterActions) => ReactNode)`，默认 `true` | 传 `false` 隐藏底栏；传入渲染函数时接收均经过 `beforeClose` 守卫的 `{ confirm, cancel, close }` 操作。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 抽屉请求更新可见状态时触发。 |
| `onOpen` | `() => void` | 打开动画开始时触发。 |
| `onOpened` | `() => void` | 打开动画结束时触发。 |
| `onClose` | `() => void` | 关闭动作开始时触发。 |
| `onClosed` | `() => void` | 关闭动画结束时触发。 |
| `onConfirm` | `(event: Event) => void` | 确认动作经守卫放行后、正式发出关闭请求前触发；若回调内关闭并重新打开弹层，新打开的弹层保持可见。 |
| `onCancel` | `(event: Event) => void` | 取消动作经守卫放行后、正式发出关闭请求前触发；若回调内关闭并重新打开弹层，新打开的弹层保持可见。 |
| `onGuardError` | `(error: unknown, action: DrawerAction) => void` | `beforeClose` 守卫抛出异常或返回被拒绝的 `Promise` 时触发。 |
| `onKeyEscape` | `(event: KeyboardEvent) => void` | 打开期间按下 `Escape` 键时触发。 |
| `onClickOverlay` | `(event: Event) => void` | 点击遮罩层时触发。 |

### 实例方法

通过 `ref`（类型 `DrawerInstance`）调用以下动作控制方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | 触发经过 `beforeClose` 守卫的确认流程。 |
| `cancel` | `(event?: Event) => void` | 触发经过 `beforeClose` 守卫的取消流程。 |
| `close` | `(event?: Event) => void` | 跳过守卫直接关闭当前抽屉。 |

### 函数式调用

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Drawer.open` | `(config: DrawerConfig) => DrawerReturn` | 命令式打开抽屉（`config.content` 为正文节点或返回正文的函数），返回控制句柄。 |
| `handle.update` | `(config: DrawerUpdateConfig) => void` | 在 `Drawer.open` 返回的句柄上动态更新抽屉配置。 |
| `handle.close` | `() => void` | 在 `Drawer.open` 返回的句柄上直接关闭该抽屉实例。 |
