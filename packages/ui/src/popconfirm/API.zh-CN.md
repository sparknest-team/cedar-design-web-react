## API

从 `@cedar-design/ui-react/popconfirm` 导入 `Popconfirm`、`PopconfirmProps` 和 `PopconfirmInstance`。样式入口为 `@cedar-design/ui-react/popconfirm/style`。`Popconfirm` 同时支持 `Trigger`（`AnchoredPopupProps`）的其余定位与弹层样式配置。

### Popconfirm Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `reference` | 绑定外部触发元素或选择器。 | `HTMLElement \| SVGElement \| string` | `-` |
| `open` | 受控可见状态，配合 `onOpenChange` 使用。 | `boolean` | `-` |
| `defaultOpen` | 非受控默认可见状态。 | `boolean` | `false` |
| `placement` | 气泡确认框相对于触发元素的弹出方位。 | `TriggerPlacement` | `'top'` |
| `trigger` | 触发显示与关闭的交互方式。 | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` |
| `strategy` | 弹层 CSS 定位策略。 | `'absolute' \| 'fixed'` | `'absolute'` |
| `popupContainer` | 弹层挂载目标，支持选择器、元素或 `false`（原地挂载）。 | `string \| HTMLElement \| false` | `-` |
| `clickOutsideToClose` | 点击外部区域时是否请求关闭。 | `boolean` | `true` |
| `escToClose` | 按下 `Escape` 键时是否请求关闭。 | `boolean` | `true` |
| `restoreFocus` | 关闭时是否将焦点恢复至触发元素。 | `boolean` | `true` |
| `disabled` | 是否禁用触发交互。 | `boolean` | `false` |

如果自定义按钮回调同步替换了 `beforeConfirm` 或 `beforeCancel` 守卫，需要再次操作才能发起确认或取消。确认或取消回调移除组件后，旧弹层不会再请求关闭。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 确认框语义状态与默认图标状态。 | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` |
| `confirmButtonText` | 确认按钮文案，默认读取当前语言环境配置。 | `string` | `-` |
| `cancelText` | 取消按钮文案，默认读取当前语言环境配置。 | `string` | `-` |
| `confirmButtonLoading` | 确认按钮的手动加载状态。 | `boolean` | `false` |
| `confirmButtonProps` | 透传给确认按钮的属性配置。 | `ButtonProps` | `-` |
| `cancelButtonProps` | 透传给取消按钮的属性配置。 | `ButtonProps` | `-` |
| `beforeConfirm` | 确认前的拦截守卫；可返回布尔值、Promise 或调用 `done`，拒绝时保留弹层打开。 | `(payload: { action: 'confirm' }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult` | `-` |
| `beforeCancel` | 取消前的拦截守卫；可返回布尔值、Promise 或调用 `done`，拒绝时保留弹层打开。 | `(payload: { action: 'cancel' }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult` | `-` |

### Popconfirm Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 默认触发元素节点。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发器渲染函数；需将 `scope.bindReference()` 返回的属性绑定到实际触发元素上。 |
| `content` | `ReactNode` | 气泡确认框正文提示内容。 |
| `icon` | `ReactNode` | 自定义提示图标，覆盖 `status` 对应的默认状态图标。 |

### Popconfirm Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求变更可见状态时触发。 |
| `onConfirm` | `() => void` | `beforeConfirm` 守卫放行后报告确认动作。 |
| `onCancel` | `() => void` | `beforeCancel` 守卫放行后报告取消动作。 |
| `onGuardError` | `(error: unknown, action: 'confirm' \| 'cancel') => void` | `beforeConfirm` 或 `beforeCancel` 守卫抛出异常或拒绝时接收错误与对应动作类型。 |
| `onOpen` | `() => void` | 打开过渡开始时触发。 |
| `onOpened` | `() => void` | 打开过渡结束时触发。 |
| `onClose` | `() => void` | 关闭过渡开始时触发。 |
| `onClosed` | `() => void` | 关闭过渡结束时触发。 |

### Popconfirm Methods

通过 `ref` 获取 `PopconfirmInstance` 实例调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 命令式打开气泡确认框。 |
| `close` | `() => void` | 命令式关闭气泡确认框。 |
| `resize` | `() => void` | 重新测量并更新已打开弹层的定位。 |
| `focusReference` | `() => void` | 将焦点移回当前触发引用元素。 |
| `setReference` | `(target?: HTMLElement \| SVGElement \| string) => void` | 动态更新弹层锚定的触发引用目标。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 读取当前解析后的触发引用元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前弹层是否位于顶层及事件是否归属当前层。 |

## Types

```ts
import {
  Popconfirm,
  type PopconfirmBeforeCancel,
  type PopconfirmBeforeConfirm,
  type PopconfirmInstance,
  type PopconfirmProps,
  type PopconfirmStatus,
} from '@cedar-design/ui-react'
```

```ts
export type PopconfirmBeforeConfirm = Guard<"confirm">
export type PopconfirmBeforeCancel = Guard<"cancel">
export type PopconfirmStatus = (typeof popconfirmStatuses)[number]
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-popconfirm-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-popconfirm-border-color` | `var(--c-color-neutral-3)` | `border` |
| `--c-popconfirm-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-popconfirm-border-width` | `var(--c-sys-popup-border-width)` | `border` |
| `--c-popconfirm-box-shadow` | `var(--c-sys-popup-shadow)` | `box-shadow` |
| `--c-popconfirm-button-margin-left` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-popconfirm-content-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-popconfirm-content-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-popconfirm-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-popconfirm-icon-margin-right` | `var(--c-sys-space-4)` | `margin-inline-end` |
| `--c-popconfirm-line-height` | `var(--c-line-height)` | `height`, `line-height` |
| `--c-popconfirm-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-popconfirm-padding-vertical` | `var(--c-sys-space-6)` | `padding` |
| `--c-popconfirm-status-danger-title-icon-color` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-popconfirm-status-info-title-icon-color` | `var(--c-sys-color-content-info)` | `color` |
| `--c-popconfirm-status-success-title-icon-color` | `var(--c-sys-color-content-success)` | `color` |
| `--c-popconfirm-title-font-size` | `var(--c-sys-font-size-md)` | `font-size`, `height` |
| `--c-popconfirm-title-icon-color` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-popconfirm-title-icon-size` | `18px` | `font-size` |
| `--c-popconfirm-title-margin-bottom` | `var(--c-sys-space-6)` | `margin-bottom` |
| `--c-popconfirm-title-text-color` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-popconfirm-border-color: var(--c-color-neutral-3);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
