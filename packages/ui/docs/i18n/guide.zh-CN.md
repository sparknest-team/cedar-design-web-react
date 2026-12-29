Cedar 默认只注册并启用简体中文（`zh-CN`）。内置语言包与国际化工具可从组件库根入口或 `@cedar-design/ui-react/locale` 导入。

## 全局注册与切换语言

```ts
import { addI18nMessages, cedarEnUS, getLocale, useLocale } from "@cedar-design/ui-react/locale";

addI18nMessages({ "en-US": cedarEnUS });
useLocale("en-US");
console.log(getLocale()); // "en-US"
```

- **`cedarZhCN` 与 `cedarEnUS`**：分别是简体中文和英文的完整内置语言包。仅 `import` 语言包不会自动注册或切换当前语言。
- **`addI18nMessages(messages, options?)`**：注册语言包。默认保留已注册的同名语言；传入 `{ overwrite: true }` 时会替换整个同名语言包（不做深度合并）。
- **`useLocale(locale)`**：切换全局激活语言（虽然函数名以 `use` 开头，但它是同步命令式切换函数，可在应用初始化或事件回调中直接调用）。只接受已通过 `addI18nMessages` 注册的语言；传入未注册语言会输出控制台提示并保持当前选择。
- **`getLocale()`**：返回当前全局语言名称（不反映局部 `ConfigProvider` 的覆盖值）。

## 为 React 子树设置局部语言（`ConfigProvider`）

通过 `ConfigProvider` 的 `locale` 属性可为任意组件子树提供完整语言包，优先级高于全局语言；省略时沿最近的父级 `ConfigProvider` 继承，最终回退到全局语言：

```tsx
import { ConfigProvider } from "@cedar-design/ui-react/config-provider";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import { Empty } from "@cedar-design/ui-react/empty";
import "@cedar-design/ui-react/empty/style";

export default function EnglishPanel() {
  return (
    <ConfigProvider locale={cedarEnUS}>
      <Empty />
    </ConfigProvider>
  );
}
```

## 服务端渲染（SSR）与内部边界

- **SSR 请求隔离**：全局语言（`useLocale` / `getLocale`）是模块级单例，同一 Node 进程内的多个应用根节点与并发请求共享同一份模块状态。**请勿在 SSR 请求处理中修改全局语言来做请求隔离**；在服务端按用户请求渲染多语言时，请始终在请求根节点包裹 `<ConfigProvider locale={requestLocale}>`，并在客户端水合时传入一致的语言包。
- **内部 Hook 边界**：`useI18n` 供组件库内部读取上下文文案（支持点路径如 `datePicker.now` 与 `{0}` 位置参数替换，缺失键时回退键名），不作为业务应用层的通用 i18n 框架接口。
