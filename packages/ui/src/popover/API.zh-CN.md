## API

从 `@cedar-design/ui-react/popover` 导入 `Popover`，从 `@cedar-design/ui-react/popover/style` 导入样式。`Popover` 同时支持 `Trigger` 的全部交互、定位及弹层配置项。

### Popover Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `open` | 受控可见状态，配合 `onOpenChange` 管理显隐。 | `boolean` | `-` |
| `defaultOpen` | 非受控初始可见状态。 | `boolean` | `false` |
| `trigger` | 触发气泡打开与关闭的交互方式。 | `PopoverTrigger \| readonly PopoverTrigger[]` | `'click'` |
| `placement` | 气泡相对于触发元素的弹出方位。 | `PopoverPlacement` | `'bottom'` |
| `showArrow` | 是否显示指向触发元素的箭头。 | `boolean` | `true` |
| `popupOffset` | 气泡与触发元素之间的像素间距。 | `number` | `10` |
| `unmountOnClose` | 关闭后是否卸载弹层内容。默认关闭后仍保留内容挂载，便于保留输入草稿和 React 状态。 | `boolean` | `false` |
| `closeOnClickReference` | 再次点击触发元素时是否关闭已打开的气泡。 | `boolean` | `true` |
| `autoFitTransformOrigin` | 是否根据实际弹出方位自动调整动画变换原点。 | `boolean` | `true` |
| `reference` | 绑定外部触发元素或选择器。 | `HTMLElement \| SVGElement \| string` | `-` |
| `popupContainer` | 弹层挂载容器；可通过修改挂载容器动态迁移已打开的弹层。 | `string \| HTMLElement \| false` | `-` |
| `hideEmpty` | 当 `title` 与 `content` 均为空时是否抑制弹层展示。 | `boolean` | `false` |
| `disabled` | 是否禁用气泡触发交互。 | `boolean` | `false` |

### Popover Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 气泡标题内容；标题存在时自动通过 `aria-labelledby` 为气泡命名。 |
| `content` | `ReactNode` | 气泡主体内容。 |
| `children` | `ReactElement<HTMLAttributes<HTMLElement>>` | 默认包裹的触发元素。 |
| `renderReference` | `(scope: TriggerReferenceSlotProps) => ReactNode` | 定制触发元素渲染，需将 `scope.bindReference()` 属性展开到实际触发节点上。 |

### Popover Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onOpenChange` | `(open: boolean) => void` | 请求变更可见状态时触发。 |
| `onOpen` | `() => void` | 打开过渡开始时触发。 |
| `onOpened` | `() => void` | 打开过渡完成时触发。 |
| `onClose` | `() => void` | 关闭过渡开始时触发。 |
| `onClosed` | `() => void` | 关闭过渡完成时触发。 |
| `onResize` | `() => void` | 弹层或触发元素尺寸变化引起重算时触发。 |
| `onClickOutside` | `(event: Event) => void` | 点击弹层与触发元素外部时触发。 |

### Popover Methods

通过 `ref` 获取 `PopoverInstance` 实例调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 命令式打开气泡卡片。 |
| `close` | `() => void` | 命令式关闭气泡卡片。 |
| `resize` | `() => void` | 重新测量并定位已打开的弹层。 |
| `focusReference` | `() => void` | 将焦点聚焦到当前触发锚点元素；在 `setReference()` 后可在同一事件处理函数内直接聚焦新锚点。 |
| `setReference` | `(target?: HTMLElement \| SVGElement \| string) => void` | 动态切换外部触发锚点元素；调用后可在同一事件处理函数内通过 `getReference()` 或 `focusReference()` 读取并聚焦新锚点。 |
| `getReference` | `() => HTMLElement \| SVGElement \| undefined` | 获取当前解析后的触发锚点元素。 |
| `isTopLayer` | `(event?: Event) => boolean` | 判断当前气泡是否位于最顶层及指定事件是否归属该层。 |

## Types

```ts
import {
  Popover,
  type PopoverInstance,
  type PopoverPlacement,
  type PopoverProps,
  type PopoverTrigger,
} from '@cedar-design/ui-react'
```

```ts
export type PopoverTrigger = TriggerEvent
export type PopoverPlacement = TriggerPlacement
```

## CSS Variables

无样式定位场景使用 Trigger。Popover 不提供 `defaultStyle`、`popoverClass` 或 `elevation`；通过 CSS 变量、`content-class` 或 `content-style` 定制外观。

Maple 暗色保留圆角 2px，阴影保留平台差异。内容与箭头共用背景和边框变量。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-popover-animation-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-popover-arrow-z-index` | `1` | `z-index` |
| `--c-popover-backdrop-filter` | `var(--c-sys-backdrop-filter-popup)` | `backdrop-filter` |
| `--c-popover-background-color` | `var(--c-sys-color-surface-overlay)` | `background-color` |
| `--c-popover-border-color` | `var(--c-sys-popup-border-color)` | `border` |
| `--c-popover-border-radius` | `var(--c-sys-popup-border-radius)` | `border-radius` |
| `--c-popover-border-width` | `var(--c-sys-popup-border-width)` | `border` |
| `--c-popover-box-shadow` | `var(--c-sys-popup-shadow)` | `box-shadow` |
| `--c-popover-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-popover-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-popover-padding-horizontal` | `var(--c-sys-space-7)` | `padding` |
| `--c-popover-padding-vertical` | `var(--c-sys-space-6)` | `padding` |
| `--c-popover-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-popover-title-content-gap` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-popover-title-font-size` | `var(--c-sys-font-size-lg)` | `font-size` |
| `--c-popover-title-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-popover-title-text-color` | `var(--c-sys-color-content-primary)` | `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-popover-background-color: var(--c-sys-color-surface-overlay);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
