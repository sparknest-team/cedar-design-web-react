## 触发器 API

从 `@cedar-design/ui-react/trigger` 导入 `Trigger` 及相关类型（`TriggerProps`、`TriggerInstance`、`TriggerEvent`、`TriggerPlacement`、`TriggerStrategy`、`TriggerPopupTranslate`、`TriggerReferenceSlotProps`、`Reference`），从 `@cedar-design/ui-react/trigger/style` 导入样式。

默认采用 `hover` 触发，触发元素与弹层可位于不同容器。跨同源 `iframe` 定位时会自动计入框架的边框、内边距和缩放。

### 触发与交互属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `open` | `boolean` | `-` | 受控的弹层可见状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控模式下的初始可见状态。 |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `'hover'` | 触发方式，可选 `'hover'`、`'click'`、`'focus'`、`'contextMenu'`、`'manual'` 或其数组组合。 |
| `disabled` | `boolean` | `false` | 是否停止触发交互；切换为禁用时已打开的弹层会关闭。 |
| `reference` | `HTMLElement \| SVGElement \| string` | `-` | 外部触发锚点，可传入已有 HTML/SVG 元素或 CSS 选择器（`Reference`）。 |
| `mouseEnterDelay` | `number` | `100` | `hover` 触发时鼠标移入打开延迟（毫秒）。 |
| `mouseLeaveDelay` | `number` | `100` | `hover` 触发时鼠标移出关闭延迟（毫秒）。 |
| `focusDelay` | `number` | `0` | `focus` 触发时聚焦打开延迟（毫秒）。 |
| `popupHoverStay` | `boolean` | `true` | `hover` 触发时鼠标移入弹层内是否保持弹层不关闭。 |
| `blurToClose` | `boolean` | `true` | `focus` 触发时焦点移出触发元素与弹层范围后是否关闭弹层。 |
| `closeOnClickReference` | `boolean` | `true` | `click` 触发时点击已打开的触发元素是否关闭弹层。 |
| `clickOutsideToClose` | `boolean` | `true` | 点击触发元素与弹层外部时是否关闭弹层。 |
| `escToClose` | `boolean` | `true` | 按下 `Escape` 键时是否关闭当前顶层弹层。 |
| `restoreFocus` | `boolean` | `true` | 按下 `Escape` 关闭弹层后是否将焦点恢复至触发元素。 |
| `preventFocus` | `boolean` | `false` | 是否阻止弹层内的指针按下（`mousedown`）移走当前焦点。 |

### 定位与挂载属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `popupContainer` | `string \| HTMLElement \| false` | `-` | 用选择器或元素指定弹层挂载容器（默认挂载至所属文档 `body`）；设为 `false` 时就地挂载。 |
| `placement` | `TriggerPlacement` | `'bottom'` | 弹层方位，可选 `'top'`、`'top-start'`、`'top-end'`、`'bottom'`、`'bottom-start'`、`'bottom-end'`、`'left'`、`'left-start'`、`'left-end'`、`'right'`、`'right-start'`、`'right-end'`。 |
| `strategy` | `'absolute' \| 'fixed'` | `'absolute'` | 弹层 CSS 定位方式（`TriggerStrategy`）。 |
| `dir` | `'ltr' \| 'rtl'` | `-` | 阅读与定位方向；省略时自动跟随触发锚点或 `ConfigProvider` 方向。 |
| `popupOffset` | `number` | `0` | 弹层与触发元素在主轴方向上的像素间距。 |
| `popupTranslate` | `readonly [number, number] \| Partial<Record<TriggerPlacement, readonly [number, number]>>` | `-` | 弹层位移（`TriggerPopupTranslate`），接受 `[x, y]` 坐标对或按方位配置的对象。 |
| `cover` | `boolean` | `false` | 弹层是否覆盖在触发元素上（扣除触发元素主轴尺寸）。 |
| `alignPoint` | `boolean` | `false` | 是否按触发事件发生时的指针坐标定位。 |
| `showArrow` | `boolean` | `false` | 是否显示弹层箭头。 |
| `autoFitPosition` | `boolean` | `true` | 视口空间不足时是否自动调整或翻转方位以适配视口。 |
| `autoFixPosition` | `boolean` | `true` | 弹层打开时是否跟踪触发元素移动与尺寸变化并自动重新定位（同时启用 `onResize` 所需的触发元素尺寸观察）。 |
| `autoFitPopupWidth` | `boolean` | `false` | 是否将弹层宽度自动设为触发元素宽度。 |
| `autoFitPopupMinWidth` | `boolean` | `false` | 是否将弹层最小宽度自动设为触发元素宽度。 |
| `autoFitTransformOrigin` | `boolean` | `false` | 是否根据实际定位方位自动设置 `transform-origin`。 |
| `updateAtScroll` | `boolean` | `false` | 滚动时是否重新计算并更新弹层位置（也可通过 `ConfigProvider` 全局开启）。 |
| `scrollToClose` | `boolean` | `false` | 滚动时是否关闭弹层（也可通过 `ConfigProvider` 全局开启）。 |
| `scrollToCloseDistance` | `number` | `0` | `scrollToClose` 启用时触发关闭所需的滚动距离阈值（像素）。 |

### 外观与动画属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `unmountOnClose` | `boolean` | `true` | 弹层关闭后是否卸载内容；设为 `false` 时关闭后保留挂载。 |
| `hideEmpty` | `boolean` | `false` | `content` 为空内容时是否不显示弹层。 |
| `animationName` | `string` | `'trigger-fade'` | 弹层过渡动画名称。 |
| `duration` | `number \| { enter: number; leave: number }` | `-` | 自定义进入和退出动画时长（毫秒）；未指定时长时，完成回调会等待应用目标过渡类后的 CSS 动画或过渡结束。 |
| `popupClass` | `string \| readonly unknown[] \| Record<string, unknown>` | `-` | 自定义弹层外层容器类名。 |
| `popupStyle` | `CSSProperties` | `-` | 自定义弹层外层容器样式。 |
| `contentClass` | `string \| readonly unknown[] \| Record<string, unknown>` | `-` | 自定义弹层内容节点类名。 |
| `contentStyle` | `CSSProperties` | `-` | 自定义弹层内容节点样式。 |
| `arrowClass` | `string \| readonly unknown[] \| Record<string, unknown>` | `-` | 自定义弹层箭头类名。 |
| `arrowStyle` | `CSSProperties` | `-` | 自定义弹层箭头样式。 |
| `openedClass` | `string \| readonly unknown[] \| Record<string, unknown>` | `-` | 弹层打开期间附加到触发元素上的类名。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发元素的单个子元素。 |
| `content` | `ReactNode` | 弹层主体渲染内容。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数；`scope` 包含当前 `open` 状态及 `bindReference` 绑定函数，用于显式绑定触发事件与无障碍属性。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求改变弹层显示状态时触发，接收请求的目标状态。 |
| `onOpen` | `() => void` | 弹层开始打开过渡时触发。 |
| `onOpened` | `() => void` | 弹层打开过渡完成并重新校准位置后触发。 |
| `onClose` | `() => void` | 弹层开始关闭过渡时触发。 |
| `onClosed` | `() => void` | 弹层关闭过渡完成时触发。 |
| `onClickOutside` | `(event: Event) => void` | 弹层打开且启用 `clickOutsideToClose` 时，点击触发元素与弹层外部触发。 |
| `onResize` | `() => void` | 弹层打开且观察到触发元素尺寸变化时，重新定位后调用此回调（无参数；触发元素的尺寸观察由 `autoFixPosition` 启用）。 |

### 实例方法

通过 `ref` 获取 `TriggerInstance`（别名 `TriggerExpose`）：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 清除待执行延迟定时器并请求打开弹层。 |
| `close` | `() => void` | 清除待执行延迟定时器并请求关闭弹层。 |
| `resize` | `() => void` | 重新测量并定位当前已打开的弹层。 |
| `focusReference` | `() => void` | 聚焦当前已连接的触发锚点元素（不触发滚动）。调用 `setReference()` 后，可在同一个事件处理函数内调用此方法聚焦新的锚点。 |
| `setReference` | `(target?: Reference) => void` | 动态设置或覆盖触发锚点（支持元素、选择器或清空覆盖）；在同一个事件处理函数内可立即通过 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 读取当前解析后的触发锚点 DOM 元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前已打开的弹层是否为所属文档中的最顶层活动弹层。 |
