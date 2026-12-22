为子组件提供语言（`locale`）、默认尺寸（`size`）、阅读方向（`dir`）、样式前缀（`prefixCls`）及公共内容（`renderEmpty`、`loading`）配置；默认只影响当前子树。主题统一交给 `ThemeProvider`，`ConfigProvider` 只负责语言、尺寸、方向与公共内容。

## 基础示例

### 基础用法

通过 `ConfigProvider` 为子组件设置统一 `size`，点击按钮在 `sm` / `lg` 之间切换；内部 `Input` 和 `Button` 无需重复声明 `size`。

<demo src="./__demos__/ProviderDemo.zh-CN.tsx"></demo>

## 公共内容

### 空状态与加载指示

`renderEmpty` 与 `loading` 由支持配置的后代组件消费，不会直接显示在 Provider 自身中。未传参的内层 Provider 继承外层共享内容，组件自身的局部 `description` 和 `icon` 优先；关闭共享内容后恢复组件内置的空状态与加载图标。

<demo src="./__demos__/SharedContent.zh-CN.tsx"></demo>
