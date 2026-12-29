## 全局设置组件默认值

每个 Cedar React 组件（包括复合子组件如 `Form.Item`、`Button.Group`、`Table.Column`、`Date.Picker`）都提供静态方法 `setPropsDefaults`，用于统一修改之后渲染实例的默认属性。建议在应用入口（挂载前）调用：

```ts
import { Button, ThemeProvider } from "@cedar-design/ui-react";

Button.setPropsDefaults({
  status: "primary",
  variant: "tonal",
  size: "lg",
});

// 其他组件与子组件遵循相同方式
ThemeProvider.setPropsDefaults({
  tag: "section",
});
```

- **显式属性优先**：JSX 实例上显式传入的属性（非 `undefined`）始终覆盖 `setPropsDefaults` 配置的默认值。
- **实例隔离与重置**：引用类型默认值（如 `ThemeProvider` 的 `styleVars: () => ({ ... })` 工厂函数或数组默认工厂）会按实例独立求值或拷贝，避免跨实例共享可变引用。传入 `{ propName: undefined }` 可将该属性恢复为组件库内置默认值。

## 全局 Context（`zIndex` 与涟漪开关）

从 `@cedar-design/ui-react/context`（或根入口 `@cedar-design/ui-react`）导入 `Context` 对象，并在需要响应式订阅的 React 组件中配合 `useUIContext()` Hook 使用：

```ts
import Context, { useUIContext } from "@cedar-design/ui-react/context";

// 在应用启动时统一抬升后续浮层起始层级，或关闭全局点击涟漪
Context.zIndex = 3000;
Context.enableRipple = false;
```

- **`zIndex`（默认 `2000`）**：控制后续新打开浮层（`Dialog`、`Drawer`、`Popover`、`Select` 等）的起始层叠基准，不会追溯修改已经处于打开状态的浮层层级。
- **`enableRipple`（默认 `true`）**：全局控制交互组件的点击涟漪反馈。设为 `false` 仅停止创建新的波纹动画（已开始的波纹会自然播放结束），不会禁用按钮或宿主的点击交互。
- **`useUIContext()`**：基于 `React.useSyncExternalStore` 订阅 `Context` 快照，在客户端安全响应变化，并在服务端渲染（SSR）期间始终返回确定性的默认快照（`{ zIndex: 2000, enableRipple: true }`）。
- **SSR 单例边界**：`Context` 是模块级单例，同一 Node 进程内的多个应用根节点与并发服务端请求共享同一模块实例；请勿在 SSR 请求处理中动态修改 `Context` 来做每请求隔离。SSR 首屏固定以 `2000` 为层级基准，客户端水合挂载后再按当前 `Context.zIndex` 递增分配；测试环境（`test`）不递增计数器以保持快照稳定。`Context` 不是 React 组件，不接收 JSX 属性或子节点。
