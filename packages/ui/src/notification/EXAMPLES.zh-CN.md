全局展示通知提醒，将信息及时有效地传达给用户。

## 基础示例

### 基本用法

自定义弹层主题时，把 CSS 变量设在弹层实际挂载的容器或 `ThemeProvider` 作用域上。

展示标题、正文和页脚确认按钮。

<demo src="./__demos__/NotificationBasics.zh-CN.tsx"></demo>

## 外观与状态

### 外观

RTL 布局中，指定左、右角仍对应屏幕的物理左、右侧；文字、图标和操作按钮随阅读方向排列。

调用方法决定状态：`Notification.default()`、`.info()`、`.success()`、`.warning()` 或 `.error()`（`.error()` 对应 `status: 'danger'`）。选项 `variant` 可取 `default`、`standard`、`text`、`outline`、`tonal`，默认 `'standard'`；传入相同 `id` 可原位更新活动通知。

<demo src="./__demos__/NotificationDemo.zh-CN.tsx"></demo>
