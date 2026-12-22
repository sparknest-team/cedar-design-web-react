## API

从 `@cedar-design/ui-react/trigger` 导入 `Trigger` 及相关类型（`TriggerProps`、`TriggerInstance`、`TriggerEvent`、`TriggerPlacement`、`TriggerStrategy`、`TriggerPopupTranslate`、`TriggerReferenceSlotProps`、`Reference`），从 `@cedar-design/ui-react/trigger/style` 导入样式。

默认采用 `hover` 触发，触发元素与弹层可位于不同容器。跨同源 `iframe` 定位时会自动计入框架的边框、内边距和缩放。

### Trigger Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控的弹层可见状态。 | `boolean` | `-` |
| `defaultOpen` | 非受控模式下的初始可见状态。 | `boolean` | `false` |
| `trigger` | 触发方式，可选 `'hover'`、`'click'`、`'focus'`、`'contextMenu'`、`'manual'` 或其数组组合。 | `TriggerEvent \| readonly TriggerEvent[]` | `'hover'` |
| `disabled` | 是否停止触发交互；切换为禁用时已打开的弹层会关闭。 | `boolean` | `false` |
| `reference` | 外部触发锚点，可传入已有 HTML/SVG 元素或 CSS 选择器（`Reference`）。 | `HTMLElement \| SVGElement \| string` | `-` |
| `mouseEnterDelay` | `hover` 触发时鼠标移入打开延迟（毫秒）。 | `number` | `100` |
| `mouseLeaveDelay` | `hover` 触发时鼠标移出关闭延迟（毫秒）。 | `number` | `100` |
| `focusDelay` | `focus` 触发时聚焦打开延迟（毫秒）。 | `number` | `0` |
| `popupHoverStay` | `hover` 触发时鼠标移入弹层内是否保持弹层不关闭。 | `boolean` | `true` |
| `blurToClose` | `focus` 触发时焦点移出触发元素与弹层范围后是否关闭弹层。 | `boolean` | `true` |
| `closeOnClickReference` | `click` 触发时点击已打开的触发元素是否关闭弹层。 | `boolean` | `true` |
| `clickOutsideToClose` | 点击触发元素与弹层外部时是否关闭弹层。 | `boolean` | `true` |
| `escToClose` | 按下 `Escape` 键时是否关闭当前顶层弹层。 | `boolean` | `true` |
| `restoreFocus` | 按下 `Escape` 关闭弹层后是否将焦点恢复至触发元素。 | `boolean` | `true` |
| `preventFocus` | 是否阻止弹层内的指针按下（`mousedown`）移走当前焦点。 | `boolean` | `false` |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `popupContainer` | 用选择器或元素指定弹层挂载容器（默认挂载至所属文档 `body`）；设为 `false` 时就地挂载。 | `string \| HTMLElement \| false` | `-` |
| `placement` | 弹层方位，可选 `'top'`、`'top-start'`、`'top-end'`、`'bottom'`、`'bottom-start'`、`'bottom-end'`、`'left'`、`'left-start'`、`'left-end'`、`'right'`、`'right-start'`、`'right-end'`。 | `TriggerPlacement` | `'bottom'` |
| `strategy` | 弹层 CSS 定位方式（`TriggerStrategy`）。 | `'absolute' \| 'fixed'` | `'absolute'` |
| `dir` | 阅读与定位方向；省略时自动跟随触发锚点或 `ConfigProvider` 方向。 | `'ltr' \| 'rtl'` | `-` |
| `popupOffset` | 弹层与触发元素在主轴方向上的像素间距。 | `number` | `0` |
| `popupTranslate` | 弹层位移（`TriggerPopupTranslate`），接受 `[x, y]` 坐标对或按方位配置的对象。 | `readonly [number, number] \| Partial<Record<TriggerPlacement, readonly [number, number]>>` | `-` |
| `cover` | 弹层是否覆盖在触发元素上（扣除触发元素主轴尺寸）。 | `boolean` | `false` |
| `alignPoint` | 是否按触发事件发生时的指针坐标定位。 | `boolean` | `false` |
| `showArrow` | 是否显示弹层箭头。 | `boolean` | `false` |
| `autoFitPosition` | 视口空间不足时是否自动调整或翻转方位以适配视口。 | `boolean` | `true` |
| `autoFixPosition` | 弹层打开时是否跟踪触发元素移动与尺寸变化并自动重新定位（同时启用 `onResize` 所需的触发元素尺寸观察）。 | `boolean` | `true` |
| `autoFitPopupWidth` | 是否将弹层宽度自动设为触发元素宽度。 | `boolean` | `false` |
| `autoFitPopupMinWidth` | 是否将弹层最小宽度自动设为触发元素宽度。 | `boolean` | `false` |
| `autoFitTransformOrigin` | 是否根据实际定位方位自动设置 `transform-origin`。 | `boolean` | `false` |
| `updateAtScroll` | 滚动时是否重新计算并更新弹层位置（也可通过 `ConfigProvider` 全局开启）。 | `boolean` | `false` |
| `scrollToClose` | 滚动时是否关闭弹层（也可通过 `ConfigProvider` 全局开启）。 | `boolean` | `false` |
| `scrollToCloseDistance` | `scrollToClose` 启用时触发关闭所需的滚动距离阈值（像素）。 | `number` | `0` |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `unmountOnClose` | 弹层关闭后是否卸载内容；设为 `false` 时关闭后保留挂载。 | `boolean` | `true` |
| `hideEmpty` | `content` 为空内容时是否不显示弹层。 | `boolean` | `false` |
| `animationName` | 弹层过渡动画名称。 | `string` | `'trigger-fade'` |
| `duration` | 自定义进入和退出动画时长（毫秒）；未指定时长时，完成回调会等待应用目标过渡类后的 CSS 动画或过渡结束。 | `number \| { enter: number; leave: number }` | `-` |
| `popupClass` | 自定义弹层外层容器类名。 | `string \| readonly unknown[] \| Record<string, unknown>` | `-` |
| `popupStyle` | 自定义弹层外层容器样式。 | `CSSProperties` | `-` |
| `contentClass` | 自定义弹层内容节点类名。 | `string \| readonly unknown[] \| Record<string, unknown>` | `-` |
| `contentStyle` | 自定义弹层内容节点样式。 | `CSSProperties` | `-` |
| `arrowClass` | 自定义弹层箭头类名。 | `string \| readonly unknown[] \| Record<string, unknown>` | `-` |
| `arrowStyle` | 自定义弹层箭头样式。 | `CSSProperties` | `-` |
| `openedClass` | 弹层打开期间附加到触发元素上的类名。 | `string \| readonly unknown[] \| Record<string, unknown>` | `-` |

### Trigger Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 作为触发元素的单个子元素。 |
| `content` | `ReactNode` | 弹层主体渲染内容。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 自定义触发元素渲染函数；`scope` 包含当前 `open` 状态及 `bindReference` 绑定函数，用于显式绑定触发事件与无障碍属性。 |

### Trigger Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求改变弹层显示状态时触发，接收请求的目标状态。 |
| `onOpen` | `() => void` | 弹层开始打开过渡时触发。 |
| `onOpened` | `() => void` | 弹层打开过渡完成并重新校准位置后触发。 |
| `onClose` | `() => void` | 弹层开始关闭过渡时触发。 |
| `onClosed` | `() => void` | 弹层关闭过渡完成时触发。 |
| `onClickOutside` | `(event: Event) => void` | 弹层打开且启用 `clickOutsideToClose` 时，点击触发元素与弹层外部触发。 |
| `onResize` | `() => void` | 弹层打开且观察到触发元素尺寸变化时，重新定位后调用此回调（无参数；触发元素的尺寸观察由 `autoFixPosition` 启用）。 |

### Trigger Methods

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

## Types

```ts
import {
  Trigger,
  type TriggerEvent,
  type TriggerExpose,
  type TriggerInstance,
  type TriggerPlacement,
  type TriggerPopupTranslate,
  type TriggerProps,
  type TriggerReference,
  type TriggerReferenceSlotProps,
  type TriggerSlots,
  type TriggerStrategy,
} from '@cedar-design/ui-react'
```

```ts
export type TriggerReference = HTMLElement | SVGElement | string
```

## 键盘与可访问性

`trigger="focus"` 支持键盘聚焦触发；开启 `escToClose` 时，按下 `Escape` 仅由所属文档中的最顶层活动浮层（`isTopLayer`）响应关闭。`Trigger` 自身不会主动注入 `role`、`aria-describedby` 或业务无障碍标签，`Tooltip`、`Popover`、`Menu` 等上层语义组件会按各自交互语义补充对应 ARIA 属性。

在焦点触发模式下，若单次外部指针按下同时引发失焦与外部点击，组件仅发出一次 `onOpenChange(false)` 关闭请求；若受控父组件未接受关闭并保持 `open={true}`，后续独立的外部点击仍会再次请求关闭，且 `onClickOutside` 会继续按外部点击事件正常通知。

## 参考元素的事件与无障碍属性绑定

通过 `children` 传入单个原生元素（或将属性与 `ref` 转发至根 DOM 元素的自定义组件）时，`Trigger` 会克隆该子元素以合并 `ref`、`openedClass`、上层语义 ARIA 属性以及 `onClick`、`onContextMenu`、`onMouseEnter`、`onMouseLeave`、`onFocus`、`onBlur` 处理器，所有触发事件均绑定在实际参考元素而非弹层上。子元素原有的事件回调会先行执行（调用 `event.preventDefault()` 或 `event.stopPropagation()` 可按对应触发规则阻止默认打开行为）；普通事件回调返回的 `Promise` 不会驱动弹层打开或加载状态。

通过 `reference` 属性绑定外部已存在的 DOM 元素或选择器时，`Trigger` 会在挂载后直接向目标元素注册原生 `click`、`contextmenu`、`mouseenter`、`mouseleave`、`focusin`、`focusout` 监听，并在切换锚点或卸载组件时自动解绑。若真实触发按钮嵌套在多层布局容器内或子组件包含多个并列节点，请改用 `renderReference={({ open, bindReference }) => ...}`，在唯一的目标原生触发元素上展开 `{...bindReference(ownProps)}`（传入该元素自身的属性对象后，服务端首屏渲染即可完成 `aria-describedby` 等属性的合并）。

上层语义浮层注入的 `aria-describedby` 会与参考元素原有的描述 ID 自动合并去重；当多个基于 `Trigger` 的浮层共用同一参考元素时，各浮层的描述 ID 会共同保留，卸载其中一个仅移除其独有的 ID，最后一个卸载后恢复业务侧最新写入的属性值。

`strategy="fixed"` 定位会自动识别祖先 `transform`、`filter`、`perspective`、`contain` 等样式形成的固定定位包含块并计入轴向缩放（不保证旋转或倾斜变换坐标系的精确贴合）。对于同源可访问 `iframe` 内的参考元素，触发锚点与弹层所属文档之间会自动换算跨文档坐标并各自绑定文档事件（不支持跨源或无共同祖先的浏览上下文）；开启 `updateAtScroll` 后，任一文档或可滚动祖先容器滚动时均会实时重算弹层位置。

当弹层挂载在同一文档的封闭 `ShadowRoot`（`mode: 'closed'`）内时，`Trigger` 仍可区分弹层内部点击与外部点击；途经封闭根宿主的点击会延后一个宏任务判定归属，依赖关闭事件精确时序的调用方需留意该行为。若参考元素通过原生 `<slot>` 投射进封闭 `ShadowRoot` 内部的滚动容器，外层 `Trigger` 无法直接探测该内部滚动容器——封闭组件可在内部发生滚动或插槽变更时主动调用 `TriggerInstance` `ref` 上的 `resize()`（如需滚动关闭，可在内部达到业务阈值时调用 `close()` 并在卸载时清理监听）。挂载在 `iframe` 内部的弹层仍受该 `iframe` 自身视口裁剪，超出框架边界的部分不可见。

## CSS Variables

Tooltip 与 Popover 自行定义箭头外观；应覆盖其组件变量，而不是 Trigger arrow-background。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-trigger-arrow-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-trigger-arrow-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-trigger-arrow-size` | `var(--c-sys-space-4)` | `height`, `width` |
| `--c-trigger-transition-duration` | `var(--c-sys-motion-duration-fast)` | `transition` |
| `--c-trigger-transition-easing` | `var(--c-sys-motion-easing-standard)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-trigger-arrow-background-color: var(--c-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
