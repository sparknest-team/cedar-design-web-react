# ConfigProvider

按组件子路径迁移时，可导入 `@cedar-design/ui-react/config-provider/style`。组件样式仍由各组件的样式入口加载。

用最外层 ConfigProvider 包住应用。在其中挂载的 global 配置对同一边界内的兄弟组件生效。不同 React 根相互隔离。服务端渲染需要的配置请直接传给最外层，嵌套 global 在客户端挂载时生效。

可在局部 `ConfigProvider` 设置 `prefixCls="shipping"`。例如，`PageHeader` 的标题类变为 `shipping-page-header__title`，`Checkbox.Group` 内的原生输入框使用 `shipping-checkbox__input`。切换前缀时，`Section` 的标题和描述仍通过原有 ID 关联。自定义样式可用这些类名限定作用范围。

```tsx
import { useState } from "react";

export default function DeliverySettings() {
  const [large, setLarge] = useState(false);
  return <CConfigProvider size={large ? "lg" : "sm"}>
    <button type="button" onClick={() => setLarge(value => !value)}>切换按钮尺寸</button>
    <CButton>配送通知</CButton>
  </CConfigProvider>;
}
```

包根入口及 `/config-provider` 子路径均导出 `configProviderProps`。

可用 `ConfigProviderSlots` 声明子内容、加载提示及 `renderEmpty` 回调。回调参数包含显示空状态的组件名称。
