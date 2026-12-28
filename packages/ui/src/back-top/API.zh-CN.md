## API

从 `@cedar-design/ui-react/back-top` 导入 `BackTop`、`BackTopProps`、`BackTopInstance`、`BackTopEasing` 和 `BackTopTarget`，从 `@cedar-design/ui-react/back-top/style` 导入样式。

即使滚动容器设置了 `scroll-behavior: smooth`，回顶过程仍按组件自身的时长和缓动执行，并保持容器原有的横向滚动位置。

### BackTop Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `targetContainer` | 用选择器、元素或获取函数指定滚动目标；省略时默认滚动页面文档。 | `BackTopTarget`（`string \| HTMLElement \| (() => HTMLElement \| null \| undefined)`） | - |
| `popupContainer` | 接受选择器或元素以指定按钮挂载容器；设为 `false` 时原地就地渲染。 | `string \| HTMLElement \| false` | - |
| `visibleHeight` | 滚动距离达到该阈值后显示回到顶部按钮（默认 `200px`）。 | `number \| string` | `200` |
| `duration` | 回顶滚动动画时长（毫秒）；设为 `0` 或系统启用减少动态效果（`prefers-reduced-motion: reduce`）时立即回到顶部。 | `number` | `200` |
| `easing` | 回顶滚动缓动曲线，支持内置曲线名称或接收 `0–1` 进度的自定义函数。 | `BackTopEasing`（`'quartOut' \| 'linear' \| 'easeInOutCubic' \| ((progress: number) => number)`） | `'quartOut'` |
| `right` | 按钮距右侧定位距离；数字按像素（`px`）处理。 | `number \| string` | - |
| `bottom` | 按钮距底部定位距离；数字按像素（`px`）处理。 | `number \| string` | - |
| `elevation` | 按钮阴影层级；设为 `false` 时关闭阴影。 | `boolean \| number` | `true` |
| `aria-label` | 原生无障碍名称，优先于 `ariaLabel`。 | `string` | - |
| `ariaLabel` | 按钮默认无障碍名称别名。 | `string` | `'Back to top'` |

### BackTop Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 自定义回到顶部按钮的内部内容；省略时渲染默认回顶图标。 |

### BackTop Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement>) => void` | 点击或键盘激活回到顶部按钮时触发。 |

### BackTop Methods

通过 `ref`（类型 `BackTopInstance`）调用实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `scrollToTop` | `() => void` | 使用当前目标容器及最新生效的 `duration` 和 `easing` 滚动回顶部；组件保持挂载期间可保留该方法引用供后续调用。 |

## Types

```ts
import {
  BackTop,
  type BackTopEasing,
  type BackTopInstance,
  type BackTopProps,
  type BackTopTarget,
} from '@cedar-design/ui-react'
```

```ts
export type BackTopEasing = "linear" | "quartOut" | "easeInOutCubic" | ((progress: number) => number)
export type BackTopTarget = string | HTMLElement | (() => HTMLElement | null | undefined)
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-back-top-background-color` | `var(--c-sys-color-surface-raised)` | `background` |
| `--c-back-top-bottom` | `40px` | `bottom` |
| `--c-back-top-button-border-radius` | `50%` | `border-radius` |
| `--c-back-top-button-size` | `var(--c-sys-control-touch-target)` | `height`, `width` |
| `--c-back-top-color-focus` | `var(--c-sys-color-action-primary)` | 组件样式 |
| `--c-back-top-focus-offset` | `2px` | 组件样式 |
| `--c-back-top-focus-width` | `2px` | 组件样式 |
| `--c-back-top-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-back-top-background-color-hover` | `var(--c-sys-color-state-hover)` | `background` |
| `--c-back-top-icon-size` | `20px` | `height`, `width` |
| `--c-back-top-right` | `40px` | `right` |
| `--c-back-top-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-back-top-z-index` | `var(--c-z-index-local-sticky)` | `z-index` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-back-top-background-color: var(--c-sys-color-surface-raised);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
