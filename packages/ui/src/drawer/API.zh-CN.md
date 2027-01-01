## API

从 `@cedar-design/ui-react/drawer` 导入 `Drawer`、`DrawerProps` 和 `DrawerInstance`。样式入口为 `@cedar-design/ui-react/drawer/style`。

键盘焦点从抽屉弹层边缘绕回原生同名单选组时，优先落在已选中项；没有选中项时，`Tab` 落在第一个可用单选项，`Shift+Tab` 落在最后一个可用单选项。

### Drawer Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控控制抽屉可见状态；受控用法在 `onOpenChange` 中更新 `open`。 | `boolean` | - |
| `defaultOpen` | 非受控初始可见状态。 | `boolean` | `false` |
| `placement` | 抽屉滑出方位；左右抽屉使用 `width`，上下抽屉使用 `height`。 | `'left' \| 'right' \| 'top' \| 'bottom'` | `'right'` |
| `width` | 左右方位抽屉面板宽度。 | `number \| string` | `250` |
| `height` | 上下方位抽屉面板高度。 | `number \| string` | `250` |
| `popupContainer` | 设置挂载目标，支持选择器、元素和 `false`（原地渲染）。 | `PopupContainer` | - |
| `zIndex` | 抽屉浮层层级（`z-index`）。 | `number` | - |
| `lockScroll` | 打开期间是否锁定背景页面滚动。 | `boolean` | `true` |
| `unmountOnClose` | 关闭动画结束后是否卸载抽屉内容。 | `boolean` | `false` |
| `overlay` | 是否显示背景遮罩层。 | `boolean` | `true` |
| `overlayClass` | 遮罩层附加类名。 | `string` | - |
| `overlayStyle` | 遮罩层行内样式。 | `CSSProperties` | - |
| `overlayClosable` | 点击遮罩是否请求关闭；关闭再重新打开后，只有本次打开期间在遮罩上开始的按下才会触发点击关闭。 | `boolean` | `true` |
| `overlayAnimationName` | 遮罩过渡动画类名。 | `string` | `'fade-drawer'` |
| `escToClose` | 按下 `Escape` 键是否请求关闭。 | `boolean` | `true` |
| `closeOnRouteChange` | 路由变化时是否自动关闭抽屉。 | `boolean` | `false` |
| `closable` | 默认页头中是否显示关闭按钮。 | `boolean` | `true` |
| `closeButtonAriaLabel` | 默认页头关闭按钮的可访问名称。 | `string` | `'Close drawer'` |
| `topDivider` | 页头下方是否显示顶部分隔线。 | `boolean` | `false` |
| `bottomDivider` | 页脚上方是否显示底部分隔线。 | `boolean` | `false` |
| `flush` | 取消正文区域内边距（保留页头与页脚内边距），便于内部列表或表格贴边铺满。 | `boolean` | `false` |
| `cancelButton` | 默认底栏中是否包含取消按钮。 | `boolean` | `true` |
| `confirmButtonText` | 确认按钮自定义文案。 | `string` | - |
| `cancelButtonText` | 取消按钮自定义文案。 | `string` | - |
| `confirmButtonProps` | 透传给确认按钮的 `Button` 属性。 | `ButtonProps` | - |
| `cancelButtonProps` | 透传给取消按钮的 `Button` 属性。 | `ButtonProps` | - |
| `confirmButtonDisabled` | 是否禁用确认按钮。 | `boolean` | `false` |
| `cancelButtonDisabled` | 是否禁用取消按钮。 | `boolean` | `false` |
| `confirmButtonLoading` | 确认按钮是否处于加载状态。 | `boolean` | `false` |
| `cancelButtonLoading` | 取消按钮是否处于加载状态。 | `boolean` | `false` |
| `drawerClass` | 抽屉面板附加类名。 | `string` | - |
| `drawerStyle` | 抽屉面板行内样式。 | `CSSProperties` | - |
| `bodyClass` | 抽屉正文区域附加类名。 | `string` | - |
| `bodyStyle` | 抽屉正文区域行内样式。 | `CSSProperties` | - |
| `aria-label` | 自定义或隐藏页头时，为抽屉提供可访问名称。 | `string` | - |
| `aria-labelledby` | 关联外部元素 ID 为抽屉命名。 | `string` | - |
| `ariaLabel` | `aria-label` 的驼峰属性别名。 | `string` | - |
| `beforeClose` | 拦截 `confirm`、`cancel` 或 `close` 动作；守卫可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 处理取消。 | `(payload: { action: DrawerAction }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>` | - |

### Drawer Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `header` | `boolean \| ReactNode`，默认 `true` | 传 `false` 隐藏页头，传 `true` 显示包含 `title` 与关闭按钮的默认页头，或传入自定义节点替换页头。 |
| `title` | `ReactNode` | 默认页头中的标题内容。 |
| `children` | `ReactNode` | 抽屉主体正文内容。 |
| `footer` | `boolean \| ((actions: DialogFooterActions) => ReactNode)`，默认 `true` | 传 `false` 隐藏底栏；传入渲染函数时接收均经过 `beforeClose` 守卫的 `{ confirm, cancel, close }` 操作。 |

### Drawer Events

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

### Drawer Methods

通过 `ref`（类型 `DrawerInstance`）调用以下动作控制方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `confirm` | `(event?: Event) => void` | 触发经过 `beforeClose` 守卫的确认流程。 |
| `cancel` | `(event?: Event) => void` | 触发经过 `beforeClose` 守卫的取消流程。 |
| `close` | `(event?: Event) => void` | 跳过守卫直接关闭当前抽屉。 |

### Drawer Service

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Drawer.open` | `(config: DrawerConfig) => DrawerReturn` | 命令式打开抽屉（`config.content` 为正文节点或返回正文的函数），返回控制句柄。 |
| `handle.update` | `(config: DrawerUpdateConfig) => void` | 在 `Drawer.open` 返回的句柄上动态更新抽屉配置。 |
| `handle.close` | `() => void` | 在 `Drawer.open` 返回的句柄上直接关闭该抽屉实例。 |

## Types

```ts
import {
  Drawer,
  type DrawerAction,
  type DrawerConfig,
  type DrawerInstance,
  type DrawerMethod,
  type DrawerPlacement,
  type DrawerProps,
  type DrawerReturn,
  type DrawerUpdateConfig,
} from '@cedar-design/ui-react'
```

```ts
export type DrawerPlacement = (typeof DRAWER_PLACEMENTS)[number]
```

## CSS Variables

内置淡入和四方向滑动在 `prefers-reduced-motion: reduce` 下关闭过渡及起始位移。自定义动画需由业务适配减少动态效果的偏好。

面板 bg 使用 surface-raised；overlay-bg 使用 sys-color-scrim；header-text-color／content-text-color 使用 content-primary，关闭按钮与标题共享 header-text-color；border-color 使用 border-default。几何、动效与层级保留 Drawer 既有默认值。Drawer 是 Cedar 平台组件，不在 Maple 创建空壳同名变量。

overlay-style 可设置实例遮罩变量，drawer-style 可设置面板内变量；两者是兄弟节点，变量不会互相继承。全局主题在实际共同祖先设置 system 变量。显式背景属性优先于变量消费。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-drawer-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-drawer-background-color` | `var(--c-sys-color-surface-raised)` | `background-color` |
| `--c-drawer-border-color` | `var(--c-sys-color-border-default)` | `border-bottom`, `border-top` |
| `--c-drawer-border-radius` | `0px` | `border-radius` |
| `--c-drawer-border-width` | `var(--c-sys-popup-border-width)` | `border-bottom`, `border-top` |
| `--c-drawer-box-shadow` | `var(--c-sys-shadow-lg)` | `box-shadow` |
| `--c-drawer-close-button-margin-left` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-drawer-close-icon-font-size` | `var(--c-size-3)` | `font-size` |
| `--c-drawer-content-padding-vertical` | `var(--c-sys-space-5)` | `padding` |
| `--c-drawer-content-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-drawer-footer-button-margin-left` | `var(--c-sys-space-5)` | `margin-inline-start` |
| `--c-drawer-footer-padding-vertical` | `var(--c-sys-space-6)` | `padding` |
| `--c-drawer-header-font-size` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-drawer-header-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-drawer-header-height` | `var(--c-size-12)` | `height` |
| `--c-drawer-header-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-drawer-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-drawer-overlay-background-color` | `var(--c-sys-color-scrim)` | `background-color` |
| `--c-drawer-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-drawer-transition-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-drawer-transition-timing-function` | `var(--c-transition-timing-function-standard)` | `transition` |
| `--c-drawer-z-index` | `var(--c-z-index-drawer)` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-drawer-border-color: var(--c-sys-color-border-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
