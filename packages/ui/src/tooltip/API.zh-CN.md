## API

从 `@cedar-design/ui-react/tooltip` 导入 `Tooltip`、`useTooltip` 及相关类型（`TooltipProps`、`TooltipInstance`、`TooltipSize`、`TooltipStatus`、`TooltipOptions`），从 `@cedar-design/ui-react/tooltip/style` 导入样式。

`Tooltip` 继承 `Trigger`（`AnchoredPopupProps`）的全部交互、定位和挂载属性，并在弹层可见且内容非空时自动通过 `aria-describedby` 将触发元素关联到 `role="tooltip"` 的提示面板。以下列出 `Tooltip` 自身的属性及与 `Trigger` 默认值不同的常用项（其余定位与交互属性详见 `Trigger` API）。

### Tooltip Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `size` | 提示框尺寸（`TooltipSize`）。 | `'xs' \| 'md'` | `'md'` |
| `status` | 提示框语义状态配色（`TooltipStatus`）。 | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` |
| `color` | 自定义提示面板及箭头的背景颜色。 | `string` | `-` |
| `textColor` | 自定义提示文字颜色。 | `string` | `-` |
| `hideEmpty` | 当 `content` 为空时默认隐藏提示弹层。 | `boolean` | `true` |
| `trigger` | 触发方式，默认同时支持悬停与聚焦触发。 | `TriggerEvent \| readonly TriggerEvent[]` | `['hover', 'focus']` |
| `placement` | 提示框相对触发元素的方位，默认位于上方。 | `TriggerPlacement` | `'top'` |
| `showArrow` | 是否显示指示箭头。 | `boolean` | `true` |
| `popupOffset` | 提示框与触发元素之间的像素间距。 | `number` | `10` |
| `autoFitTransformOrigin` | 是否根据实际定位方位自动计算变换原点。 | `boolean` | `true` |
| `unmountOnClose` | 关闭后是否卸载提示弹层内容。 | `boolean` | `true` |
| `open` | 受控的可见状态。 | `boolean` | `-` |
| `defaultOpen` | 非受控初始可见状态。 | `boolean` | `false` |
| `disabled` | 是否禁用提示触发。 | `boolean` | `false` |
| `reference` | 外部触发锚点元素或选择器。 | `HTMLElement \| SVGElement \| string` | `-` |
| `popupContainer` | 提示层挂载容器；传 `false` 时就地挂载。 | `string \| HTMLElement \| false` | `-` |

### Tooltip Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发元素的单个子元素。 |
| `content` | `ReactNode` | 提示弹层内容。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 通过 `{ open, bindReference }` 自定义渲染并绑定触发元素。 |

### Tooltip Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求改变提示显示状态时触发。 |
| `onOpen` | `() => void` | 提示开始打开过渡时触发。 |
| `onOpened` | `() => void` | 提示打开过渡完成并重新定位后触发。 |
| `onClose` | `() => void` | 提示开始关闭过渡时触发。 |
| `onClosed` | `() => void` | 提示关闭过渡完成时触发。 |
| `onClickOutside` | `(event: Event) => void` | 点击触发元素和提示弹层外部时触发。 |
| `onResize` | `() => void` | 提示打开且观察到触发元素尺寸变化并重新定位后触发。 |

### Tooltip Methods

通过 `ref` 获取 `TooltipInstance`：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 清除延迟定时器并请求打开提示。 |
| `close` | `() => void` | 清除延迟定时器并请求关闭提示。 |
| `resize` | `() => void` | 重新测量并定位已打开的提示弹层。 |
| `focusReference` | `() => void` | 聚焦当前触发锚点元素；调用 `setReference()` 后可在同一事件处理函数内调用以聚焦新锚点。 |
| `setReference` | `(target?: TriggerReference) => void` | 动态更新或清除触发锚点；可在同一事件处理函数内立即通过 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 获取当前解析后的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前已打开的提示是否处于所属文档顶层。 |

### useTooltip Options

`useTooltip(value: string | TooltipOptions)` 用于为已有元素附加文字提示：可直接传入提示字符串、传入包含内容与方位的配置对象，或传入 `{ ellipsis: true }` 仅在纯文本发生溢出时显示完整文本提示（自动监听文本变更与元素尺寸变化，并在 `referenceProps` 中附带 `"text-ellipsis"` 类名）。将返回的 `referenceProps` 传给目标触发元素，并在当前 React 树中渲染返回的 `tooltip` 节点。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `content` | 固定提示文本（当 `ellipsis` 未开启时使用）。 | `string` | `-` |
| `placement` | 提示方位（`ellipsis: true` 时固定使用 `'top'`）。 | `TriggerPlacement` | `'top'` |
| `ellipsis` | 设为 `true` 时自动检测触发元素文本是否横向或纵向溢出，仅在溢出时显示完整文本提示。 | `boolean` | `false` |

## Types

```ts
import {
  Tooltip,
  useTooltip,
  type TooltipInstance,
  type TooltipOptions,
  type TooltipProps,
  type TooltipSize,
  type TooltipStatus,
} from '@cedar-design/ui-react'
```

```ts
export type TooltipSize = "xs" | "md"
export type TooltipStatus = "default" | "primary" | "info" | "success" | "warning" | "danger"
export type TooltipOptions = | { content: string
```

## CSS Variables

所有内置主题 opacity 为 1。彩色实心状态文字遵循 Button，统一使用 on-dark，明暗模式一致。Maple 暗色保留圆角 4px、字号 14px、纵向／横向内边距 8px／16px。中性表面在明暗模式均保持深色。`color` 同时设置内容与箭头背景，`text-color` 设置文字；显式 content-style／arrow-style 覆盖各自节点。自定义颜色／透明度需重新验证。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-tooltip-animation-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-tooltip-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-tooltip-background-color` | `var(--c-sys-color-surface-tooltip)` | `background-color` |
| `--c-tooltip-border-color` | `transparent` | `border` |
| `--c-tooltip-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-tooltip-border-width` | `var(--c-sys-popup-border-width)` | `border` |
| `--c-tooltip-box-shadow` | `var(--c-sys-shadow-sm)` | `box-shadow` |
| `--c-tooltip-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-tooltip-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-tooltip-max-width` | `350px` | `max-width` |
| `--c-tooltip-opacity` | `1` | `opacity` |
| `--c-tooltip-padding-horizontal` | `var(--c-sys-space-6)` | `padding` |
| `--c-tooltip-padding-vertical` | `var(--c-sys-space-4)` | `padding` |
| `--c-tooltip-size-xs-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-tooltip-size-xs-padding-horizontal` | `var(--c-sys-space-4)` | `padding` |
| `--c-tooltip-size-xs-padding-vertical` | `var(--c-sys-space-2)` | `padding` |
| `--c-tooltip-status-danger-background-color` | `var(--c-sys-color-status-danger)` | `background-color` |
| `--c-tooltip-status-danger-text-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-tooltip-status-info-background-color` | `var(--c-sys-color-status-info)` | `background-color` |
| `--c-tooltip-status-info-text-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-tooltip-status-primary-background-color` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-tooltip-status-primary-text-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-tooltip-status-success-background-color` | `var(--c-sys-color-status-success)` | `background-color` |
| `--c-tooltip-status-success-text-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-tooltip-status-warning-background-color` | `var(--c-sys-color-status-warning)` | `background-color` |
| `--c-tooltip-status-warning-text-color` | `var(--c-sys-color-content-on-warning)` | `color` |
| `--c-tooltip-text-color` | `var(--c-sys-color-content-on-dark)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-tooltip-background-color: var(--c-sys-color-surface-tooltip);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
