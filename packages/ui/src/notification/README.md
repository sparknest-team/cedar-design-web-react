# Notification

开始导出后，点击完成导出会更新同一条通知。使用关闭按钮可将它移除。

[报表导出](./__demos__/NotificationDemo.zh-CN.tsx)

使用 `Notification.default()` 显示中性状态。省略 `variant` 时使用原有浮层外观，也可选择 `default`、`standard`、`text`、`outline` 或 `tonal`。对同一 ID 更新外观会保留通知和剩余展示时间。

如果通知内容要读取 React Context，在该位置的第一条通知中传入 `contextWrapper`。它通过 `children` 接收通知列表。同一位置的后续通知沿用这个 Provider，直到整列通知关闭并移除。

在文档根节点或通知列表外的主题作用域设置 `--c-notification-z-index`，可以指定通知的层级。未设置时，取主题的 `--c-z-index-notification` 与分配层级中较大的值。 [完整示例](./__demos__/NotificationLayer.zh-CN.tsx)

将主题变量设在通知实际挂载的容器或它的祖先。RTL 布局中，位置值里的 `left` 和 `right` 仍对应屏幕的左右两侧，文字、图标和操作按钮随阅读方向排列。

```ts
import { Notification, type NotificationProps, type NotificationInstance } from "@cedar-design/ui-react/notification";
```

按位置清空会立即释放原 ID，并保留其他角落的队列。复用已清空的 ID 会创建新通知。清空不触发关闭回调。 [查看队列示例](#components/notification)
