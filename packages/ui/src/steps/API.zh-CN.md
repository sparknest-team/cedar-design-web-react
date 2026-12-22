## API

从 `@cedar-design/ui-react/steps` 导入 `Steps` 和 `Step`（亦可通过 `Steps.Step` 访问），从 `@cedar-design/ui-react/steps/style` 导入样式。

### Steps Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `modelValue` | 受控的当前步骤序号，从 `1` 开始计数。 | `number` | - |
| `defaultValue` | 非受控模式下的初始步骤序号，从 `1` 开始计数。 | `number` | `1` |
| `changeable` | 是否开启点击与键盘交互切换步骤。开启后，方向键在未禁用的步骤间移动焦点，`Home` 和 `End` 分别定位首尾可用步骤，`Enter` 或空格键选择当前聚焦的步骤。 | `boolean` | `false` |
| `type` | 步骤条视觉类型。其中 `'arrow'` 与 `'navigation'` 始终保持横向布局。 | `'default' \| 'arrow' \| 'dot' \| 'navigation'` | `'default'` |
| `orientation` | 步骤条排列方向（`'arrow'` 与 `'navigation'` 类型下忽略 `'vertical'`，保持横向）。 | `'horizontal' \| 'vertical'` | `'horizontal'` |
| `contentPlacement` | 步骤标题与描述相对于步骤节点的位置。 | `'right' \| 'bottom'` | `'right'` |
| `size` | 步骤条尺寸。 | `'sm' \| 'md'` | `'md'` |
| `status` | 当前活动步骤的状态；前后步骤未单独覆盖时自动推导为 `'finish'` 或 `'wait'`。 | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` |
| `showLine` | 是否显示步骤之间的连接线。 | `boolean` | `true` |

### Steps Slots

下列图标插槽若传入渲染函数，会接收 `StepScope` 参数：`{ index: number; status: StepStatus; active: boolean; disabled: boolean }`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `finishIcon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 自定义处于 `'finish'` 状态步骤的默认完成图标。 |
| `errorIcon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 自定义处于 `'error'` 状态步骤的默认错误图标。 |
| `children` | `ReactNode` | 声明 `Steps.Step`（或 `Step`）子项列表，支持自动展开 `Fragment`。 |

### Steps Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(current: number) => void` | 用户通过点击或键盘激活新步骤时触发，接收新的步骤序号（从 `1` 开始）。 |
| `onChange` | `(current: number, previous: number, event: Event) => void` | 步骤切换时在 `onValueChange` 之后触发，依次接收新步骤序号、上一步骤序号和原生事件。 |

### Steps Methods

`ref`（类型为 `StepsInstance`）指向步骤条根容器 `HTMLDivElement` 元素。

### StepsStep Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 单独覆盖当前步骤项的状态；省略时根据 `Steps` 的当前序号和 `status` 自动推导。 | `'wait' \| 'process' \| 'finish' \| 'error'` | - |
| `disabled` | 禁用该步骤项的选择与键盘焦点停靠。 | `boolean` | `false` |

### StepsStep Slots

所有 `Steps.Step` 渲染属性均支持传入静态 `ReactNode` 或接收 `StepScope`（`{ index: number; status: StepStatus; active: boolean; disabled: boolean }`）的渲染函数。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤标题内容，优先级高于 `children`。 |
| `description` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤辅助描述内容。 |
| `icon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 自定义步骤图标内容（`'arrow'` 与 `'dot'` 类型下默认不渲染图标区）。 |
| `node` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 完全替换步骤指示节点内容（`'arrow'` 类型下不渲染节点区）。 |
| `children` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 未提供 `title` 时作为步骤标题渲染的内容。 |

### StepsStep Methods

`ref`（类型为 `StepInstance`）指向单个步骤项根容器 `HTMLDivElement` 元素。

## Types

```ts
import {
  Step,
  Steps,
  type StepInstance,
  type StepProps,
  type StepsContentPlacement,
  type StepsInstance,
  type StepsProps,
  type StepsSize,
  type StepStatus,
  type StepsType,
} from '@cedar-design/ui-react'
```

```ts
export type StepsType = "default" | "arrow" | "dot" | "navigation"
export type StepStatus = "wait" | "process" | "finish" | "error"
export type StepsSize = "sm" | "md"
export type StepsContentPlacement = "right" | "bottom"
export type StepsInstance = HTMLDivElement
export type StepInstance = HTMLDivElement
```

## 阅读方向与键盘交互

`Steps` 自动继承 `ConfigProvider` 的 `dir` 或最近的 DOM `dir="ltr"` / `dir="rtl"` 属性，并支持运行时动态切换。横向步骤条的步骤节点、连接线与方向箭头均随当前阅读方向排列，纵向步骤条（`orientation="vertical"`）保持从上到下排布；步骤序号、当前进度状态与自定义图标内容保持原有语义不变。

开启 `changeable` 后，横向模式下 `ArrowLeft` / `ArrowRight` 按当前阅读方向在未禁用步骤之间移动焦点，纵向模式下使用 `ArrowUp` / `ArrowDown`；`Home` 与 `End` 分别聚焦首尾可用步骤，处于 `disabled` 的步骤会被自动跳过。按下 `Enter` 或 `Space` 确认激活当前聚焦步骤（触发 `onValueChange` 与 `onChange`）；仅移动键盘焦点或切换阅读方向不会修改当前步骤进度。

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-steps-arrow-item-background-color-error` | `var(--c-sys-color-content-danger)` | `background-color`, `border-inline-start` |
| `--c-steps-arrow-item-background-color-finish` | `var(--c-sys-color-state-selected)` | `background-color`, `border-inline-start` |
| `--c-steps-arrow-item-background-color-process` | `var(--c-sys-color-action-primary)` | `background-color`, `border-inline-start` |
| `--c-steps-arrow-item-background-color-wait` | `var(--c-sys-color-surface-muted)` | `background-color`, `border-inline-start` |
| `--c-steps-arrow-item-description-color-error` | `var(--c-sys-color-surface-default)` | `color` |
| `--c-steps-arrow-item-description-color-finish` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-arrow-item-description-color-process` | `var(--c-sys-color-surface-default)` | `color` |
| `--c-steps-arrow-item-description-color-wait` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-arrow-item-description-margin-top` | `0` | `margin-top` |
| `--c-steps-arrow-item-gap` | `var(--c-sys-space-2)` | `margin-inline-end` |
| `--c-steps-arrow-item-title-color-error` | `var(--c-sys-color-surface-default)` | `color` |
| `--c-steps-arrow-item-title-color-finish` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-steps-arrow-item-title-color-process` | `var(--c-sys-color-surface-default)` | `color` |
| `--c-steps-arrow-item-title-color-wait` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-arrow-item-title-font-weight-active` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-steps-arrow-size-md-title-padding-left` | `var(--c-sys-space-6)` | `padding-inline-start` |
| `--c-steps-arrow-size-sm-title-padding-left` | `var(--c-sys-space-7)` | `padding-inline-start` |
| `--c-steps-changeable-hover-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-steps-circle-horizontal-item-description-margin-top` | `var(--c-sys-space-1)` | `margin-top` |
| `--c-steps-circle-item-background-color-error` | `var(--c-sys-color-content-danger)` | `background-color` |
| `--c-steps-circle-item-background-color-finish` | `var(--c-sys-color-state-selected)` | `background-color` |
| `--c-steps-circle-item-background-color-process` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-steps-circle-item-background-color-wait` | `var(--c-sys-color-surface-muted)` | `background-color` |
| `--c-steps-circle-item-border-color-error` | `transparent` | `border` |
| `--c-steps-circle-item-border-color-finish` | `transparent` | `border` |
| `--c-steps-circle-item-border-color-process` | `transparent` | `border` |
| `--c-steps-circle-item-border-color-wait` | `transparent` | `border` |
| `--c-steps-circle-item-description-color-error` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-circle-item-description-color-finish` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-circle-item-description-color-process` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-circle-item-description-color-wait` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-circle-item-icon-border-radius` | `50%` | `border-radius` |
| `--c-steps-circle-item-icon-gap` | `var(--c-sys-space-5)` | `inset-inline-start`, `margin-inline-end`, `padding-inline-end` |
| `--c-steps-circle-item-icon-text-color-error` | `var(--c-sys-color-surface-default)` | `color` |
| `--c-steps-circle-item-icon-text-color-finish` | `var(--c-sys-color-action-primary)` | `color` |
| `--c-steps-circle-item-icon-text-color-process` | `var(--c-sys-color-surface-default)` | `color` |
| `--c-steps-circle-item-icon-text-color-wait` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-circle-item-tail-color-error` | `var(--c-sys-color-content-danger)` | `background-color` |
| `--c-steps-circle-item-tail-color-process` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-steps-circle-item-tail-color-wait` | `var(--c-sys-color-border-default)` | `background-color` |
| `--c-steps-circle-item-tail-size` | `var(--c-sys-border-width)` | `height`, `inset-inline-start`, `top`, `width` |
| `--c-steps-circle-item-title-color-error` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-steps-circle-item-title-color-finish` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-steps-circle-item-title-color-process` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-steps-circle-item-title-color-wait` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-circle-item-title-font-weight-active` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-steps-circle-tail-hack-width` | `5000px` | `width` |
| `--c-steps-circle-vertical-item-description-margin-top` | `var(--c-sys-space-1)` | `margin-top` |
| `--c-steps-circle-vertical-tail-padding-extra` | `var(--c-sys-space-3)` | `padding` |
| `--c-steps-direction-horizontal-description-width` | `var(--c-size-35)` | `max-width` |
| `--c-steps-dot-horizontal-item-description-margin-top` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-steps-dot-horizontal-item-title-margin-top` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-steps-dot-item-background-color-error` | `var(--c-sys-color-content-danger)` | `background-color` |
| `--c-steps-dot-item-background-color-finish` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-steps-dot-item-background-color-process` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-steps-dot-item-background-color-wait` | `var(--c-sys-color-content-secondary)` | `background-color` |
| `--c-steps-dot-item-border-color-error` | `var(--c-sys-color-content-danger)` | `border-color` |
| `--c-steps-dot-item-border-color-finish` | `var(--c-sys-color-action-primary)` | `border-color` |
| `--c-steps-dot-item-border-color-process` | `var(--c-sys-color-action-primary)` | `border-color` |
| `--c-steps-dot-item-border-color-wait` | `var(--c-sys-color-content-secondary)` | `border-color` |
| `--c-steps-dot-item-description-color-error` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-dot-item-description-color-finish` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-dot-item-description-color-process` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-dot-item-description-color-wait` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-dot-item-icon-border-radius` | `50%` | `border-radius` |
| `--c-steps-dot-item-icon-gap` | `var(--c-sys-space-2)` | `inset-inline-start`, `margin-inline-end`, `padding-top` |
| `--c-steps-dot-item-icon-margin-left` | `calc((var(--c-steps-label-vertical-content-width) - var(--c-steps-dot-item-icon-size)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--c-steps-dot-item-icon-size` | `var(--c-size-2)` | `height`, `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `margin-top`, `padding-top`, `top`, `width` |
| `--c-steps-dot-item-icon-size-active` | `var(--c-spacing-5)` | `height`, `margin-inline-start`, `margin-top`, `width` |
| `--c-steps-dot-item-tail-color-error` | `var(--c-sys-color-content-danger)` | `background-color` |
| `--c-steps-dot-item-tail-color-process` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-steps-dot-item-tail-color-wait` | `var(--c-sys-color-border-default)` | `background-color` |
| `--c-steps-dot-item-tail-size` | `var(--c-sys-border-width)` | `height`, `top` |
| `--c-steps-dot-item-title-color-error` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-steps-dot-item-title-color-finish` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-steps-dot-item-title-color-process` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-steps-dot-item-title-color-wait` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-steps-dot-item-title-font-weight-active` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-steps-dot-vertical-item-description-margin-top` | `var(--c-sys-space-2)` | `margin-top` |
| `--c-steps-dot-vertical-item-dot-margin-top` | `var(--c-sys-space-4)` | `margin-top` |
| `--c-steps-dot-vertical-item-dot-margin-top-active` | `calc(var(--c-steps-dot-vertical-item-dot-margin-top) - (var(--c-steps-dot-item-icon-size-active) - var(--c-steps-dot-item-icon-size)))` | `margin-top` |
| `--c-steps-dot-vertical-item-icon-margin-right` | `var(--c-sys-space-6)` | `margin-inline-end` |
| `--c-steps-dot-vertical-tail-padding-bottom` | `var(--c-sys-space-1)` | `padding-bottom` |
| `--c-steps-dot-vertical-tail-padding-top-extra` | `var(--c-sys-space-2)` | `padding-top` |
| `--c-steps-label-vertical-content-width` | `100%` | `inset-inline-start`, `margin-inline-start` |
| `--c-steps-navigation-arrow-color` | `var(--c-sys-color-content-secondary)` | `border` |
| `--c-steps-navigation-arrow-line-width` | `var(--c-border-width-2)` | `border` |
| `--c-steps-navigation-arrow-right` | `30px` | `inset-inline-end` |
| `--c-steps-navigation-arrow-size` | `var(--c-sys-space-3)` | `height`, `width` |
| `--c-steps-navigation-arrow-spacing-right` | `var(--c-spacing-5)` | `padding-inline-end` |
| `--c-steps-navigation-arrow-top` | `var(--c-spacing-5)` | `top` |
| `--c-steps-navigation-content-margin-bottom` | `var(--c-sys-space-7)` | `margin-bottom` |
| `--c-steps-navigation-description-padding-right` | `var(--c-sys-space-7)` | `padding-inline-end` |
| `--c-steps-navigation-ink-background-color` | `var(--c-sys-color-action-primary)` | `background-color` |
| `--c-steps-navigation-ink-height` | `var(--c-border-width-2)` | `height` |
| `--c-steps-navigation-ink-spacing-left` | `var(--c-spacing-none)` | `inset-inline-start` |
| `--c-steps-navigation-ink-spacing-right` | `30px` | `inset-inline-end` |
| `--c-steps-navigation-margin-right` | `var(--c-spacing-10)` | `margin-inline-end` |
| `--c-steps-navigation-padding-left` | `var(--c-sys-space-7)` | `padding-inline-start` |
| `--c-steps-node-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-steps-size-md` | `var(--c-size-7)` | `height`, `inset-inline-start`, `line-height`, `margin-inline-start`, `margin-top`, `padding`, `padding-inline-end`, `top`, `width` |
| `--c-steps-size-md-arrow` | `var(--c-size-18)` | `border-bottom`, `border-inline-start`, `border-top`, `height`, `inset-inline-end`, `padding-inline-start` |
| `--c-steps-size-md-description-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-steps-size-md-icon-font-size` | `var(--c-size-4)` | `font-size` |
| `--c-steps-size-md-item-icon-margin-left` | `calc((var(--c-steps-label-vertical-content-width) - var(--c-steps-size-md)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--c-steps-size-md-title-font-size` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-steps-size-sm` | `var(--c-size-6)` | `height`, `inset-inline-start`, `line-height`, `margin-inline-start`, `padding`, `padding-inline-end`, `top`, `width` |
| `--c-steps-size-sm-arrow` | `var(--c-size-10)` | `border-bottom`, `border-inline-start`, `border-top`, `height`, `inset-inline-end`, `padding-inline-start` |
| `--c-steps-size-sm-description-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-steps-size-sm-icon-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-steps-size-sm-item-icon-margin-left` | `calc((var(--c-steps-label-vertical-content-width) - var(--c-steps-size-sm)) / 2)` | `inset-inline-start`, `margin-inline-start` |
| `--c-steps-size-sm-title-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-steps-transition-duration-1` | `var(--c-sys-motion-duration-fast)` | `transition` |
| `--c-steps-transition-timing-function-linear` | `var(--c-transition-timing-function-linear)` | `transition` |
| `--c-steps-vertical-item-min-height` | `90px` | `min-height` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-steps-arrow-item-description-color-error: var(--c-sys-color-surface-default);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
