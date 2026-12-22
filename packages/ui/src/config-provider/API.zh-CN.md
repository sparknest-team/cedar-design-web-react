## API

从 `@cedar-design/ui-react/config-provider` 导入 `ConfigProvider`、`ConfigProviderProps`、`ConfigProviderInstance` 和 `ConfigProviderSlots`。`ConfigProvider` 为 React 子树提供 Cedar 全局或局部配置，包裹层 `div` 默认使用 `display: contents`。

### ConfigProvider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 子树内组件的默认继承尺寸；未显式传入的配置会继承外层 `ConfigProvider`。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | - |
| `prefixCls` | 组件样式类名前缀；省略时继承外层配置。 | `string` | `'c'` |
| `locale` | 局部 Cedar 语言包配置；省略时继承外层配置。 | `CedarLang` | - |
| `dir` | 阅读与布局方向，设置后作用于包裹容器并参与浮层阅读方向的计算。 | `'ltr' \| 'rtl'` | - |
| `global` | 嵌套提供器设为 `true` 时可将配置发布至同一最外层提供器作用域内的兄弟区域；服务端渲染（SSR）首屏初始配置请直接传给最外层提供器。 | `boolean` | `false` |
| `updateAtScroll` | 浮层默认是否随滚动容器滚动重新计算定位。 | `boolean` | `false` |
| `scrollToClose` | 浮层默认是否在滚动时自动关闭。 | `boolean` | `false` |

### ConfigProvider Slots

`children`、`renderEmpty` 与 `loading` 共同构成 `ConfigProviderSlots`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 接收当前配置的 React 子树节点。 |
| `renderEmpty` | `(scope: { component: string }) => ReactNode` | 全局或局部自定义空状态渲染函数，接收触发空态的组件名 `{ component }`。 |
| `loading` | `ReactNode` | 全局或局部自定义默认加载指示器节点。 |

### ConfigProvider Methods

`ref`（类型 `ConfigProviderInstance`，即 `HTMLDivElement`）指向默认样式为 `display: contents` 的包裹 `div` 元素。

## Types

```ts
import {
  ConfigProvider,
  type ConfigProviderInstance,
  type ConfigProviderProps,
  type ConfigProviderSlots,
} from '@cedar-design/ui-react'
```

```ts
export type ConfigProviderInstance = HTMLDivElement
```

## 阅读方向

使用 `<ConfigProvider dir="rtl">` 可为局部子树启用从右到左（RTL）阅读方向；省略 `dir` 时继承外层 `ConfigProvider`，也可嵌套 `<ConfigProvider dir="ltr">` 在局部切回 LTR。普通原生 DOM `dir` 容器同样会被识别并参与浮层方向计算。`ConfigProvider` 默认渲染样式为 `display: contents` 的包裹 `div` 来承载 `dir`，不会额外增加布局盒，请将其放置在允许 `div` 元素的 HTML 上下文中；它不会修改全局 `document` 的方向属性。明确表达物理左右方位的配置项仍保持物理左右语义。

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
