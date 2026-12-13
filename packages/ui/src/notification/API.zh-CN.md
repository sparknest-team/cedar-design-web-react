## API

通过 `@cedar-design/ui-react/notification` 导入 `Notification` 服务、`NotificationComponent` 组件及相关类型，并加载 `@cedar-design/ui-react/notification/style` 使用组件样式。

### Notification 静态方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `Notification.default` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示默认状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.info` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示信息状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.success` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示成功状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.warning` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示警告状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.error` | `(config: string \| NotificationConfig) => NotificationReturn` | 显示错误状态通知并返回带 `close()` 的句柄。可传入字符串或 `NotificationConfig`。 |
| `Notification.remove` | `(id: string) => void` | 按 ID 请求关闭对应通知并触发关闭回调。 |
| `Notification.clear` | `(position?: NotificationPosition) => void` | 静默清空指定角落的通知队列；省略 `position` 时清空所有角落。 |

### NotificationReturn 实例方法

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `close` | `() => void` | 关闭本次调用创建的通知项并触发其 `onClose` 回调。 |

### NotificationConfig 配置项

`NotificationConfig` 支持除 `ref`、`status` 外的 `NotificationComponent` 属性与渲染属性（其中 `content` 为必填），并额外提供以下队列配置：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `id` | `string` | `-` | 通知唯一标识。同一角落的同 ID 通知会原位更新；通过服务更新同一 ID 时，若传入 `duration` 会重新计时。 |
| `position` | `'top-left' \| 'top-right' \| 'bottom-left' \| 'bottom-right'` | `'top-right'` | 通知弹出的屏幕角落位置。 |
| `contextWrapper` | `ComponentType<PropsWithChildren>` | `-` | 包裹该角落通知队列根节点的组件，可为队列提供 React Context。 |

### NotificationConfig 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `(id: string \| number) => void` | 服务通知关闭时触发，接收当前通知的 ID。 |

### NotificationComponent 属性

`NotificationComponent` 直接渲染单个 `li` 通知项，并透传其余原生 `li` 属性。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `variant` | `NotificationVariant` | `'standard'` | 配置通知表面外观变体。 |
| `status` | `'default' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 通知语义状态。 |
| `showIcon` | `boolean` | `true` | 是否显示状态图标。 |
| `closable` | `boolean` | `false` | 是否显示关闭按钮。 |
| `duration` | `number` | `3000` | 自动关闭延时（毫秒），非负数；传入 `0` 表示常驻。服务更新同一 ID 时，显式传入 `duration` 会重新计时。 |
| `resetOnUpdate` | `boolean` | `false` | 组件更新时是否重置自动关闭计时器。 |
| `closeButtonAriaLabel` | `string` | `'Close notification'` | 关闭按钮的无障碍名称（`aria-label`）。 |

### NotificationComponent 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode \| (() => ReactNode)` | 通知标题内容，支持 `ReactNode` 或返回 `ReactNode` 的渲染函数。 |
| `content` | `ReactNode \| (() => ReactNode)` | 通知正文内容，支持 `ReactNode` 或返回 `ReactNode` 的渲染函数。在 `NotificationConfig` 中为必填项。 |
| `footer` | `ReactNode \| (() => ReactNode)` | 通知底部操作或补充内容区，支持 `ReactNode` 或返回 `ReactNode` 的渲染函数。 |
| `icon` | `ReactNode \| (() => ReactNode)` | 自定义状态图标，支持 `ReactNode` 或返回 `ReactNode` 的渲染函数。 |
| `closeIcon` | `ReactNode \| (() => ReactNode)` | 自定义关闭按钮图标内容。 |
| `closeIconElement` | `ReactNode \| (() => ReactNode)` | 自定义完整的关闭图标节点元素。 |

### NotificationComponent 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `() => void` | 组件通知项关闭时触发；组件关闭回调无参数（区别于服务关闭回调接收通知 ID）。 |

### NotificationComponent 实例引用

`NotificationComponent` 的 `ref`（`NotificationInstance`）指向通知项根 `HTMLLIElement` 元素。
