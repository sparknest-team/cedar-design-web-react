## 选择语言

### 为 React 子树设置语言

从 `@cedar-design/ui-react/locale` 导入 `cedarEnUS` 或 `cedarZhCN`，将完整语言包传给 `ConfigProvider.locale`。子组件继承最近的语言包，未指定时回退到全局语言。下面的示例会更新提示框内置关闭按钮的无障碍名称。

### 设置浏览器端的全局默认语言

客户端初始化或事件处理中，使用 `@cedar-design/ui-react/locale` 的 `addI18nMessages({ "en-US": cedarEnUS })` 注册英文，再调用 `useLocale("en-US")` 切换。简体中文默认已注册并启用。`getLocale()` 返回全局选择。给 `addI18nMessages` 传入 `{ overwrite: true }` 可以替换已注册语言包。

### 在服务器上渲染

为每个请求的 `ConfigProvider` 传入所需语言包，用同一个设置渲染并水合页面。加载同一模块的 React 根节点共享全局语言。
