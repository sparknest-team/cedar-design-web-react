## ConfigProvider API

从 `@cedar-design/ui-react/config-provider` 导入 `ConfigProvider`、`ConfigProviderProps`、`ConfigProviderInstance` 和 `ConfigProviderSlots`。`ConfigProvider` 为 React 子树提供 Cedar 全局或局部配置，包裹层 `div` 默认使用 `display: contents`。

### ConfigProvider 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - | 子树内组件的默认继承尺寸；未显式传入的配置会继承外层 `ConfigProvider`。 |
| `prefixCls` | `string` | `'c'` | 组件样式类名前缀；省略时继承外层配置。 |
| `locale` | `CedarLang` | - | 局部 Cedar 语言包配置；省略时继承外层配置。 |
| `dir` | `'ltr' \| 'rtl'` | - | 阅读与布局方向，设置后作用于包裹容器并参与浮层阅读方向的计算。 |
| `global` | `boolean` | `false` | 嵌套提供器设为 `true` 时可将配置发布至同一最外层提供器作用域内的兄弟区域；服务端渲染（SSR）首屏初始配置请直接传给最外层提供器。 |
| `updateAtScroll` | `boolean` | `false` | 浮层默认是否随滚动容器滚动重新计算定位。 |
| `scrollToClose` | `boolean` | `false` | 浮层默认是否在滚动时自动关闭。 |

### 渲染属性

`children`、`renderEmpty` 与 `loading` 共同构成 `ConfigProviderSlots`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 接收当前配置的 React 子树节点。 |
| `renderEmpty` | `(scope: { component: string }) => ReactNode` | 全局或局部自定义空状态渲染函数，接收触发空态的组件名 `{ component }`。 |
| `loading` | `ReactNode` | 全局或局部自定义默认加载指示器节点。 |

### 实例引用

`ref`（类型 `ConfigProviderInstance`，即 `HTMLDivElement`）指向默认样式为 `display: contents` 的包裹 `div` 元素。
