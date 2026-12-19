## Popconfirm API

从 `@cedar-design/ui-react/popconfirm` 导入 `Popconfirm`、`PopconfirmProps` 和 `PopconfirmInstance`。样式入口为 `@cedar-design/ui-react/popconfirm/style`。`Popconfirm` 同时支持 `Trigger`（`AnchoredPopupProps`）的其余定位与弹层样式配置。

### 触发与定位

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `reference` | `HTMLElement \| SVGElement \| string` | `-` | 绑定外部触发元素或选择器。 |
| `open` | `boolean` | `-` | 受控可见状态，配合 `onOpenChange` 使用。 |
| `defaultOpen` | `boolean` | `false` | 非受控默认可见状态。 |
| `placement` | `TriggerPlacement` | `'top'` | 气泡确认框相对于触发元素的弹出方位。 |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` | 触发显示与关闭的交互方式。 |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | 弹层 CSS 定位策略。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 弹层挂载目标，支持选择器、元素或 `false`（原地挂载）。 |
| `clickOutsideToClose` | `boolean` | `true` | 点击外部区域时是否请求关闭。 |
| `escToClose` | `boolean` | `true` | 按下 `Escape` 键时是否请求关闭。 |
| `restoreFocus` | `boolean` | `true` | 关闭时是否将焦点恢复至触发元素。 |
| `disabled` | `boolean` | `false` | 是否禁用触发交互。 |

### 确认与取消

如果自定义按钮回调同步替换了 `beforeConfirm` 或 `beforeCancel` 守卫，需要再次操作才能发起确认或取消。确认或取消回调移除组件后，旧弹层不会再请求关闭。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger'` | `'info'` | 确认框语义状态与默认图标状态。 |
| `confirmButtonText` | `string` | `-` | 确认按钮文案，默认读取当前语言环境配置。 |
| `cancelText` | `string` | `-` | 取消按钮文案，默认读取当前语言环境配置。 |
| `confirmButtonLoading` | `boolean` | `false` | 确认按钮的手动加载状态。 |
| `confirmButtonProps` | `ButtonProps` | `-` | 透传给确认按钮的属性配置。 |
| `cancelButtonProps` | `ButtonProps` | `-` | 透传给取消按钮的属性配置。 |
| `beforeConfirm` | `(payload: { action: 'confirm' }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult` | `-` | 确认前的拦截守卫；可返回布尔值、Promise 或调用 `done`，拒绝时保留弹层打开。 |
| `beforeCancel` | `(payload: { action: 'cancel' }, done: BeforeHookDone, context: ActionGuardContext) => BeforeHookResult` | `-` | 取消前的拦截守卫；可返回布尔值、Promise 或调用 `done`，拒绝时保留弹层打开。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 默认触发元素节点。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发器渲染函数；需将 `scope.bindReference()` 返回的属性绑定到实际触发元素上。 |
| `content` | `ReactNode` | 气泡确认框正文提示内容。 |
| `icon` | `ReactNode` | 自定义提示图标，覆盖 `status` 对应的默认状态图标。 |

### 事件回调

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

### 实例方法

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
