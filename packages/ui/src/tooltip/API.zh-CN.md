## 文字提示 API

从 `@cedar-design/ui-react/tooltip` 导入 `Tooltip`、`useTooltip` 及相关类型（`TooltipProps`、`TooltipInstance`、`TooltipSize`、`TooltipStatus`、`TooltipOptions`），从 `@cedar-design/ui-react/tooltip/style` 导入样式。

`Tooltip` 继承 `Trigger`（`AnchoredPopupProps`）的全部交互、定位和挂载属性，并在弹层可见且内容非空时自动通过 `aria-describedby` 将触发元素关联到 `role="tooltip"` 的提示面板。以下列出 `Tooltip` 自身的属性及与 `Trigger` 默认值不同的常用项（其余定位与交互属性详见 `Trigger` API）。

### Tooltip 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'md'` | `'md'` | 提示框尺寸（`TooltipSize`）。 |
| `status` | `'default' \| 'primary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 提示框语义状态配色（`TooltipStatus`）。 |
| `color` | `string` | `-` | 自定义提示面板及箭头的背景颜色。 |
| `textColor` | `string` | `-` | 自定义提示文字颜色。 |
| `hideEmpty` | `boolean` | `true` | 当 `content` 为空时默认隐藏提示弹层。 |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `['hover', 'focus']` | 触发方式，默认同时支持悬停与聚焦触发。 |
| `placement` | `TriggerPlacement` | `'top'` | 提示框相对触发元素的方位，默认位于上方。 |
| `showArrow` | `boolean` | `true` | 是否显示指示箭头。 |
| `popupOffset` | `number` | `10` | 提示框与触发元素之间的像素间距。 |
| `autoFitTransformOrigin` | `boolean` | `true` | 是否根据实际定位方位自动计算变换原点。 |
| `unmountOnClose` | `boolean` | `true` | 关闭后是否卸载提示弹层内容。 |
| `open` | `boolean` | `-` | 受控的可见状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始可见状态。 |
| `disabled` | `boolean` | `false` | 是否禁用提示触发。 |
| `reference` | `HTMLElement \| SVGElement \| string` | `-` | 外部触发锚点元素或选择器。 |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 提示层挂载容器；传 `false` 时就地挂载。 |

### Tooltip 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发元素的单个子元素。 |
| `content` | `ReactNode` | 提示弹层内容。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 通过 `{ open, bindReference }` 自定义渲染并绑定触发元素。 |

### Tooltip 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求改变提示显示状态时触发。 |
| `onOpen` | `() => void` | 提示开始打开过渡时触发。 |
| `onOpened` | `() => void` | 提示打开过渡完成并重新定位后触发。 |
| `onClose` | `() => void` | 提示开始关闭过渡时触发。 |
| `onClosed` | `() => void` | 提示关闭过渡完成时触发。 |
| `onClickOutside` | `(event: Event) => void` | 点击触发元素和提示弹层外部时触发。 |
| `onResize` | `() => void` | 提示打开且观察到触发元素尺寸变化并重新定位后触发。 |

### Tooltip 实例方法

通过 `ref` 获取 `TooltipInstance`：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 清除延迟定时器并请求打开提示。 |
| `close` | `() => void` | 清除延迟定时器并请求关闭提示。 |
| `resize` | `() => void` | 重新测量并定位已打开的提示弹层。 |
| `focusReference` | `() => void` | 聚焦当前触发锚点元素；调用 `setReference()` 后可在同一事件处理函数内调用以聚焦新锚点。 |
| `setReference` | `(target?: Reference) => void` | 动态更新或清除触发锚点；可在同一事件处理函数内立即通过 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 获取当前解析后的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前已打开的提示是否处于所属文档顶层。 |

### useTooltip 配置属性

`useTooltip(value: string | TooltipOptions)` 用于为已有元素附加文字提示：可直接传入提示字符串、传入包含内容与方位的配置对象，或传入 `{ ellipsis: true }` 仅在纯文本发生溢出时显示完整文本提示（自动监听文本变更与元素尺寸变化，并在 `referenceProps` 中附带 `"text-ellipsis"` 类名）。将返回的 `referenceProps` 传给目标触发元素，并在当前 React 树中渲染返回的 `tooltip` 节点。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `content` | `string` | `-` | 固定提示文本（当 `ellipsis` 未开启时使用）。 |
| `placement` | `TriggerPlacement` | `'top'` | 提示方位（`ellipsis: true` 时固定使用 `'top'`）。 |
| `ellipsis` | `boolean` | `false` | 设为 `true` 时自动检测触发元素文本是否横向或纵向溢出，仅在溢出时显示完整文本提示。 |
