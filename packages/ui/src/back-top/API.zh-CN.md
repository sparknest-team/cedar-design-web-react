## 回到顶部 API

从 `@cedar-design/ui-react/back-top` 导入 `BackTop`、`BackTopProps`、`BackTopInstance`、`BackTopEasing` 和 `BackTopTarget`，从 `@cedar-design/ui-react/back-top/style` 导入样式。

即使滚动容器设置了 `scroll-behavior: smooth`，回顶过程仍按组件自身的时长和缓动执行，并保持容器原有的横向滚动位置。

### BackTop 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `targetContainer` | `BackTopTarget`（`string \| HTMLElement \| (() => HTMLElement \| null \| undefined)`） | - | 用选择器、元素或获取函数指定滚动目标；省略时默认滚动页面文档。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 接受选择器或元素以指定按钮挂载容器；设为 `false` 时原地就地渲染。 |
| `visibleHeight` | `number \| string` | `200` | 滚动距离达到该阈值后显示回到顶部按钮（默认 `200px`）。 |
| `duration` | `number` | `200` | 回顶滚动动画时长（毫秒）；设为 `0` 或系统启用减少动态效果（`prefers-reduced-motion: reduce`）时立即回到顶部。 |
| `easing` | `BackTopEasing`（`'quartOut' \| 'linear' \| 'easeInOutCubic' \| ((progress: number) => number)`） | `'quartOut'` | 回顶滚动缓动曲线，支持内置曲线名称或接收 `0–1` 进度的自定义函数。 |
| `right` | `number \| string` | - | 按钮距右侧定位距离；数字按像素（`px`）处理。 |
| `bottom` | `number \| string` | - | 按钮距底部定位距离；数字按像素（`px`）处理。 |
| `elevation` | `boolean \| number` | `true` | 按钮阴影层级；设为 `false` 时关闭阴影。 |
| `aria-label` | `string` | - | 原生无障碍名称，优先于 `ariaLabel`。 |
| `ariaLabel` | `string` | `'Back to top'` | 按钮默认无障碍名称别名。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义回到顶部按钮的内部内容；省略时渲染默认回顶图标。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击或键盘激活回到顶部按钮时触发。 |

### 实例方法

通过 `ref`（类型 `BackTopInstance`）调用实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollToTop` | `() => void` | 使用当前目标容器及最新生效的 `duration` 和 `easing` 滚动回顶部；组件保持挂载期间可保留该方法引用供后续调用。 |
