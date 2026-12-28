## API

从 `@cedar-design/ui-react/slider` 导入 `Slider`、`SliderProps` 和 `SliderInstance`。样式入口为 `@cedar-design/ui-react/slider/style`。

未传入 `disabled`、`readOnly`、`status` 或 `readPretty` 时，滑块继承表单里的对应状态。显式传入 `false` 或 `status="default"` 可以覆盖对应状态。

### Slider Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控的数值或范围模型。范围模式使用由下界和上界组成的二元数组。 | `SliderModelValue` (`number \| [number, number] \| [] \| null`) | - |
| `defaultValue` | 非受控模式下的初始数值或范围数组。 | `SliderValue` (`number \| [number, number]`) | `0` |
| `min` | 滑块最小值边界。 | `number \| string` | `0` |
| `max` | 滑块最大值边界。 | `number \| string` | `100` |
| `step` | 步进间隔，需为正数。 | `number \| string` | `1` |
| `range` | 是否开启双滑块范围选择模式。范围模式的两个滑块不会交叉。 | `boolean` | `false` |
| `orientation` | 轨道方向，支持水平或垂直排列。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `showTicks` | 是否在轨道上显示步进刻度点（步数达到 1000 及以上时自动隐藏刻度点）。 | `boolean` | `false` |
| `marks` | 自定义刻度标记映射，键为落在 `[min, max]` 范围内的数值，值为标记文本。 | `Record<number, string>` | - |
| `showInput` | 是否显示用于直接输入并提交数值的数字输入框。 | `boolean` | `false` |
| `disabled` | 是否禁用滑块交互。原生 `fieldset` 禁用时，滑块退出 Tab 顺序，当前正在进行的拖动会以最后提出的值结束；首个 `legend` 内的控件遵循原生例外仍可操作。 | `boolean` | - |
| `readOnly` | 是否设为只读状态（保持可聚焦但阻止修改值）。 | `boolean` | - |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `showTooltip` | 控制数值提示框显示策略：`true` 在悬停、聚焦或拖动时显示，`'always'` 始终显示，`false` 关闭提示。 | `boolean \| 'always'` | `true` |
| `formatTooltip` | 格式化提示框展示文本及滑块 `aria-valuetext`。 | `(value: number) => string \| number` | - |
| `activeColor` | 已选区间填充轨道的颜色。 | `string` | - |
| `trackColor` | 背景未选轨道的颜色。 | `string` | - |
| `thumbColor` | 滑块手柄的颜色。 | `string` | - |
| `labelColor` | 提示框背景颜色。 | `string` | - |
| `labelTextColor` | 提示框文字颜色。 | `string` | - |
| `trackHeight` | 轨道厚度尺寸（正数像素值或 CSS 长度）。 | `number \| string` | - |
| `thumbSize` | 滑块手柄尺寸（正数像素值或 CSS 长度）。 | `number \| string` | - |
| `ariaLabel` | 滑块手柄的无障碍名称。范围模式下可传入二元字符串数组分别命名起止两个滑块。 | `string \| [string, string]` | - |
| `aria-label` | 原生无障碍标签属性，未提供 `ariaLabel` 时用于命名滑块或只读/弹层触发器。 | `string` | - |
| `aria-describedby` | 关联外部无障碍描述元素的 ID 列表，会与表单字段描述及错误提示合并。 | `string` | - |

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `editMode` | 编辑模式。`'direct'` 直接在轨道上操作；`'click'` 或 `'dblclick'` 启用弹层草稿延迟编辑，确认后才发布正式值。弹层打开后，连续操作会逐次基于最新草稿更新；取消会结束正在拖动的手柄，并丢弃已排队的指针移动、步进和数字输入。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑模式下受控控制弹层打开状态。 | `boolean` | - |
| `defaultOpen` | 延迟编辑模式下弹层的初始打开状态。 | `boolean` | `false` |
| `openTriggerTarget` | 延迟编辑模式下触发打开弹层的目标区域。 | `'field' \| 'icon'` | `'field'` |
| `placeholder` | 延迟编辑触发器的占位提示文案。 | `string` | - |
| `popupContainer` | 延迟编辑弹层的挂载容器，传 `false` 时原地挂载。 | `string \| HTMLElement \| false` | - |
| `beforeCommit` | 延迟编辑确认前的提交守卫。可返回布尔值、Promise，或调用 `done` 回调，并通过 `context.signal` 响应取消。 | `(payload: { value: SliderModelValue; previousValue: SliderModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | - |
| `readPretty` | 是否渲染为纯阅读态展示文本。 | `boolean` | - |
| `emptyText` | 阅读态或延迟编辑触发器在值为空时的占位展示文案。 | `string` | `'-'` |
| `emptyValues` | 判定当前值视为空值的取值列表（空数组 `[]` 也始终视为空）。 | `readonly unknown[]` | `[null, undefined, '']` |
| `clearable` | 延迟编辑弹层是否显示清空操作。 | `boolean` | `false` |
| `emptyValue` | 延迟编辑弹层执行清空操作时写入的值或取值函数。 | `SliderModelValue \| (() => SliderModelValue)` | - |

### Slider Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderButton` | `(scope: { currentValue: number; index: number }) => ReactNode` | 自定义滑块手柄内部内容，接收当前手柄数值 `currentValue` 与滑块索引 `index`。 |
| `renderRead` | `(value: SliderModelValue, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容，接收当前模型值与默认格式化文本。 |

### Slider Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: SliderModelValue) => void` | 模型值变更时触发，接收新的数值或范围值。 |
| `onChange` | `(value: SliderModelValue) => void` | 模型值变更时在 `onValueChange` 之后触发，接收新的数值或范围值。 |
| `onStart` | `() => void` | 指针拖动、轨道点击、键盘步进或数字输入框提交交互开始时触发。 |
| `onEnd` | `(value: SliderValue) => void` | 单次滑块交互结束时触发，接收该次交互最后提出的值（包括因 `fieldset` 禁用而提前结束拖动时的最后提议值）。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态变化时触发。 |

### Slider Methods

通过 `ref` 获取 `SliderInstance` 命令式实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定索引的滑块手柄，`index` 从 `0` 开始，默认为 `0`（延迟编辑模式下会先请求打开弹层再聚焦对应滑块）。 |
| `blur` | `() => void` | 移除当前滑块或延迟编辑器的焦点。 |

## Types

```ts
import {
  Slider,
  type SliderEmits,
  type SliderExpose,
  type SliderInstance,
  type SliderModelValue,
  type SliderOrientation,
  type SliderProps,
  type SliderSlots,
  type SliderTooltipFormatter,
  type SliderTooltipVisibility,
  type SliderValue,
} from '@cedar-design/ui-react'
```

```ts
export type SliderOrientation = NonNullable<SliderTrackProps["orientation"]>
export type SliderTooltipFormatter = NonNullable<SliderTrackProps["formatTooltip"]>
export type SliderTooltipVisibility = NonNullable<SliderTrackProps["showTooltip"]>
export type SliderModelValue = SliderValue | [] | null
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-slider-color-active` | `var(--c-sys-color-accent)` | `background` |
| `--c-slider-control-height` | `var(--c-sys-control-height-md)` | `height`, `min-height`, `padding-bottom`, `padding-inline-end`, `width` |
| `--c-slider-color-disabled` | `var(--c-sys-color-content-disabled)` | `background`, `border-color` |
| `--c-slider-error-color` | `var(--c-sys-color-content-danger)` | 组件样式 |
| `--c-slider-font-size` | `var(--c-sys-font-size-sm)` | `font-size` |
| `--c-slider-gap` | `var(--c-sys-space-4)` | `bottom`, `gap`, `left`, `padding` |
| `--c-slider-input-width` | `80px` | `width` |
| `--c-slider-border-radius` | `var(--c-sys-radius-md)` | `border-radius` |
| `--c-slider-status-danger-color` | `var(--c-sys-color-status-danger)` | `background`, `border-color` |
| `--c-slider-status-default-color` | `var(--c-sys-color-content-primary)` | `background`, `border-color` |
| `--c-slider-status-info-color` | `var(--c-sys-color-status-info)` | `background`, `border-color` |
| `--c-slider-status-primary-color` | `var(--c-sys-color-action-primary)` | `background`, `border-color` |
| `--c-slider-status-secondary-color` | `var(--c-sys-color-content-secondary)` | `background`, `border-color` |
| `--c-slider-status-success-color` | `var(--c-sys-color-status-success)` | `background`, `border-color` |
| `--c-slider-status-tertiary-color` | `var(--c-sys-color-content-tertiary)` | `background`, `border-color` |
| `--c-slider-status-warning-color` | `var(--c-sys-color-status-warning)` | `background`, `border-color` |
| `--c-slider-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-slider-thumb-border-color` | `var(--c-sys-color-accent)` | `border` |
| `--c-slider-thumb-border-width` | `2px` | `border` |
| `--c-slider-thumb-color` | `var(--c-sys-color-surface-default)` | `background` |
| `--c-slider-thumb-size` | `16px` | `height`, `width` |
| `--c-slider-tooltip-background-color` | `var(--c-sys-color-surface-tooltip)` | `background` |
| `--c-slider-tooltip-color` | `var(--c-sys-color-content-on-dark)` | `color` |
| `--c-slider-track-color` | `var(--c-sys-color-state-hover)` | `background` |
| `--c-slider-track-height` | `4px` | `height`, `width` |
| `--c-slider-transition-duration` | `var(--c-sys-motion-duration-fast)` | `transition` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-slider-color-active: var(--c-sys-color-accent);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
