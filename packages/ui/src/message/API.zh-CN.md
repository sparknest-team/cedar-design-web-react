## Message API

从 `@cedar-design/ui-react/message` 导入 `Message`，从 `@cedar-design/ui-react/message/style` 导入样式。声明式组件挂载在 `Message.Component`（或命名导出 `MessageComponent`）上。

### Message.Component 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | `false` | 受控控制提示打开状态。打开期间，关闭按钮和定时器通过 `onOpenChange` 请求置为 `false`；`open` 变为 `false` 后，退出动画期间不会再次发出关闭请求。退场消息会从辅助技术中隐藏，消息内的操作在重新打开前无法触发。 |
| `duration` | `number` | `3000` | 自动关闭时长（有限非负毫秒值）；设为 `0` 时常驻不自动关闭。非法值同样会保持提示打开，并在开发环境输出警告。 |
| `pauseOnHover` | `boolean` | `false` | 指针悬停时暂停自动关闭倒计时并保留剩余时间；切换挂载容器后，若指针未悬停在消息上，倒计时会继续进行。 |
| `resetOnUpdate` | `boolean` | `false` | 是否允许在更新或调用 `restartTimer()` 时按当前 `duration` 重置倒计时。 |
| `position` | `'top' \| 'center' \| 'bottom'` | `'top'` | 提示展示位置。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 挂载容器（支持选择器或 DOM 元素）；传 `false` 时就地内联渲染。 |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 提示语义状态。 |
| `variant` | `MessageVariant`（`SurfaceVariant`） | `'default'` | 提示表面视觉变体。 |
| `loading` | `boolean` | `false` | 是否显示加载旋转图标。 |
| `showIcon` | `boolean` | `true` | 是否显示状态或加载图标。 |
| `closable` | `boolean` | `false` | 是否显示关闭按钮。 |
| `closeButtonAriaLabel` | `string` | `'Close message'` | 关闭按钮的无障碍名称。 |
| `overlay` | `boolean` | `false` | 是否在提示后方显示可选遮罩层。 |
| `overlayClass` | `string` | - | 遮罩层自定义类名。 |
| `overlayStyle` | `CSSProperties` | - | 遮罩层自定义内联样式。 |

### Message.Component 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 声明式组件子内容；同时传入 `children` 与 `content` 时优先渲染 `children`。 |
| `content` | `ReactNode \| (() => ReactNode)` | 提示正文内容或无参渲染函数。 |
| `icon` | `ReactNode \| (() => ReactNode)` | 自定义前置图标节点或无参渲染函数。 |
| `action` | `ReactNode \| (() => ReactNode)` | 提示右侧相邻操作区域节点或无参渲染函数。 |

### Message.Component 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 打开期间点击关闭按钮或倒计时结束时触发，请求将状态置为 `false`。 |
| `onOpen` | `() => void` | 提示开始打开时触发。 |
| `onOpened` | `() => void` | 提示打开过渡完成时触发。 |
| `onClose` | `() => void` | 提示开始关闭时触发。 |
| `onClosed` | `() => void` | 提示关闭过渡完成时触发。 |

### Message.Component 实例方法

通过组件 `ref`（类型 `MessageInstance`）调用以下方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `restartTimer` | `() => void` | 在组件处于打开状态且启用 `resetOnUpdate` 时，重置自动关闭倒计时。 |

### MessageOptions 服务专有配置与回调

命令式服务配置 `MessageOptions` 继承除 `ref` 外的 `Message.Component` 属性与渲染属性（服务调用中 `popupContainer` 默认挂载至 `document.body`），并额外支持以下字段与带 `id` 的关闭回调。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `id` | `string \| number` | - | 提示唯一标识；在同一挂载容器和同一 `position` 下复用相同 `id` 会原地更新该条提示（启用 `resetOnUpdate` 时一并重置计时器）。 |
| `contextWrapper` | `ComponentType<PropsWithChildren>` | - | 包裹服务宿主渲染树的可选 React 上下文容器组件。 |
| `onClose` | `(id: string \| number) => void` | - | 服务提示开始关闭时触发，接收当前提示的 `id`。 |
| `onClosed` | `(id: string \| number) => void` | - | 服务提示关闭动画结束并移除后触发，接收当前提示的 `id`。 |

### Message 命令式服务方法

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
