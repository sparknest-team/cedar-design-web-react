## API

从 `@cedar-design/ui-react/switch` 导入 `Switch`、`SwitchProps`、`SwitchValue`、`SwitchSize`、`SwitchVariant`、`SwitchInstance`。按需样式入口为 `@cedar-design/ui-react/switch/style`。

在 `onClick` 中调用 `event.preventDefault()` 会取消本次切换（鼠标点击、`Enter` 和空格键激活均适用），取消后不会执行 `beforeChange`。渲染到开关按钮 DOM 外的 Portal 内容可独立接收点击、按键和焦点事件。

### Switch Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控开关状态值，支持布尔值、字符串或数字（`SwitchValue = string \| number \| boolean`）。 | `SwitchValue \| null` | `-` |
| `defaultValue` | 非受控模式下的初始状态值，未设置时回退到 `uncheckedValue`。 | `SwitchValue` | `uncheckedValue` |
| `checkedValue` | 开启状态对应的值，支持布尔值、字符串或数字。 | `SwitchValue` | `true` |
| `uncheckedValue` | 关闭状态对应的值，支持布尔值、字符串或数字。 | `SwitchValue` | `false` |
| `shape` | 轨道与滑块的圆角形态。 | `'default' \| 'rounded' \| 'pill'` | `'default'` |
| `variant` | 开关视觉外观变体。 | `'default' \| 'outline' \| 'tonal' \| 'line'` | `'default'` |
| `size` | 开关尺寸；未显式传入时继承上下文尺寸（`xs` 映射为 `sm`，`xl` 映射为 `lg`）。 | `'sm' \| 'md' \| 'lg'` | `'md'` |
| `status` | 开启状态的语义色彩状态；省略保持默认外观。 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `ripple` | 是否在切换激活时开启滑块水波纹反馈。 | `boolean` | `true` |
| `handleElevation` | 滑块阴影层级；`true` 等同于 `2`，`false` 为无阴影，传入数字时限制在 `0–24`。 | `boolean \| number` | `true` |
| `checkedColor` | 开启状态下的自定义轨道颜色。 | `string` | `-` |
| `uncheckedColor` | 关闭状态下的自定义轨道颜色。 | `string` | `-` |
| `loadingColor` | 加载指示器的自定义颜色。 | `string` | `-` |
| `disabled` | 是否禁用开关；禁用时阻止激活。 | `boolean` | `false` |
| `readOnly` | 是否只读；只读状态下阻止值切换，但仍可聚焦并触发 `onClick` 通知。 | `boolean` | `false` |
| `loading` | 是否处于加载状态；加载时阻止激活，并用加载指示器替换滑块图标。 | `boolean` | `false` |
| `aria-label` | 无可见关联标签时的纯图标开关无障碍名称。 | `string` | `-` |
| `beforeChange` | 切换前拦截函数，签名为 `(payload: { value: SwitchValue; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>`。可同步返回布尔值、返回 Promise 或调用 `done` 完成检查；返回 `false` 或拒绝时取消切换，等待期间阻止重复激活。 | `(payload: { value: SwitchValue; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>` | `-` |
| `editMode` | 字段编辑模式；`click` 或 `dblclick` 启用延迟弹层编辑。弹层打开后连续操作会逐次更新最新草稿；取消弹层后，已排队的点击和按键事件会被丢弃。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑模式下弹层的受控展开状态。 | `boolean` | `-` |
| `defaultOpen` | 延迟编辑模式下弹层的非受控初始展开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑弹层的挂载容器，传 `false` 时在原位挂载。 | `string \| HTMLElement \| false` | `-` |
| `beforeCommit` | 延迟编辑确认提交前的校验守卫。 | `(payload: { value: SwitchValue \| null; previousValue: SwitchValue \| null }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => boolean \| void \| Promise<boolean \| void>` | `-` |
| `clearable` | 延迟编辑模式下是否允许清除字段值。 | `boolean` | `false` |
| `emptyValues` | 判定为空值的集合，用于阅读态与字段空态展示。 | `readonly unknown[]` | `[null, undefined, '']` |
| `emptyValue` | 清除操作写入的空值或空值工厂函数；未传时回退到 `uncheckedValue`。 | `SwitchValue \| null \| (() => SwitchValue \| null)` | `uncheckedValue` |
| `readPretty` | 是否启用阅读态展示。 | `boolean` | `false` |
| `emptyText` | 阅读态或延迟编辑触发器在值为空时显示的占位文本。 | `string` | `'-'` |

### Switch Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `checkedText` | `ReactNode` | 开启状态下的轨道内文字；在 `variant="line"` 或 `size="sm"` 时隐藏。 |
| `uncheckedText` | `ReactNode` | 关闭状态下的轨道内文字；在 `variant="line"` 或 `size="sm"` 时隐藏。 |
| `checkedIcon` | `ReactNode` | 开启状态下的滑块图标；加载或 `beforeChange` 等待期间会被加载动画替换。 |
| `uncheckedIcon` | `ReactNode` | 关闭状态下的滑块图标；加载或 `beforeChange` 等待期间会被加载动画替换。 |
| `renderRead` | `(value: SwitchValue \| null) => ReactNode` | 自定义 `readPretty` 阅读态的渲染内容。 |

### Switch Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: MouseEvent<HTMLButtonElement> \| KeyboardEvent<HTMLButtonElement>) => void` | 允许的指针点击或键盘（`Enter` / 空格）激活时首先触发。输入法组字期间，`Enter` 和空格交由输入法处理，不触发开关激活。 |
| `onChange` | `(value: SwitchValue \| null, event: Event) => void` | 新值被接受后同时接收触发切换的原生事件。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层请求打开或关闭时触发。 |
| `onFocus` | `(event: FocusEvent<HTMLButtonElement>) => void` | 开关按钮获得焦点时触发（忽略按钮外 Portal 冒泡事件）。 |
| `onBlur` | `(event: FocusEvent<HTMLButtonElement>) => void` | 开关按钮失去焦点时触发（忽略按钮外 Portal 冒泡事件）。 |

### Switch Methods

`ref`（类型 `SwitchInstance`，即 `HTMLButtonElement`）在 `editMode="direct"` 直排模式下指向原生 `<button>` 元素；在 `click` 或 `dblclick` 延迟编辑模式下指向弹层编辑器内已挂载的开关按钮元素。

## Types

```ts
import {
  Switch,
  type SwitchInstance,
  type SwitchProps,
  type SwitchShape,
  type SwitchSize,
  type SwitchValue,
  type SwitchVariant,
} from '@cedar-design/ui-react'
```

```ts
export type SwitchValue = string | number | boolean
export type SwitchSize = "sm" | "md" | "lg"
export type SwitchShape = "square" | "round"
export type SwitchVariant = (typeof switchVariants)[number]
export type SwitchInstance = HTMLButtonElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-switch-border-radius` | `var(--c-sys-radius-pill)` | `border-radius` |
| `--c-switch-text-color-checked` | `var(--c-switch-text-color)` | `color` |
| `--c-switch-disabled-opacity` | `0.5` | `opacity` |
| `--c-switch-duration` | `var(--c-sys-motion-duration-standard)` | `transition` |
| `--c-switch-focus-width` | `2px` | 组件样式 |
| `--c-switch-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-switch-gap` | `var(--c-sys-space-2)` | `inset-inline-start`, `padding-inline` |
| `--c-switch-handle-background-color` | `var(--c-sys-color-surface-default)` | `background`, `color` |
| `--c-switch-handle-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-switch-handle-size` | `16px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--c-switch-height` | `24px` | `height` |
| `--c-switch-hit-area` | `0px` | `inset` |
| `--c-switch-line-handle-size` | `20px` | `height`, `inset-inline-start`, `padding-inline`, `width` |
| `--c-switch-line-height` | `12px` | `height` |
| `--c-switch-loading-duration` | `1s` | `animation` |
| `--c-switch-outline-border-color` | `var(--c-sys-color-content-secondary)` | `background`, `border` |
| `--c-switch-outline-border-width` | `var(--c-sys-border-width)` | `border` |
| `--c-switch-ripple-duration` | `400ms` | `animation` |
| `--c-switch-ripple-scale` | `2.4` | `transform` |
| `--c-switch-shadow-color` | `#0003` | 组件样式 |
| `--c-switch-size-lg-scale` | `1.2` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--c-switch-size-sm-scale` | `0.8` | `font-size`, `height`, `inset-inline-start`, `min-width`, `padding-inline`, `width` |
| `--c-switch-status-danger-color` | `var(--c-sys-color-status-danger)` | `background`, `border-color`, `color` |
| `--c-switch-status-danger-handle-background-color` | `var(--c-switch-handle-background-color)` | `background` |
| `--c-switch-status-danger-handle-color` | `var(--c-switch-status-danger-color)` | `color` |
| `--c-switch-status-danger-text-color` | `var(--c-sys-color-content-on-danger)` | `color` |
| `--c-switch-status-default-color` | `var(--c-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--c-switch-status-default-handle-background-color` | `var(--c-switch-handle-background-color)`<br>`var(--c-sys-color-surface-default)` (`:root[cedar-theme='dark']`) | `background` |
| `--c-switch-status-default-handle-color` | `var(--c-switch-status-default-color)`<br>`var(--c-sys-color-content-primary)` (`:root[cedar-theme='dark']`) | `color` |
| `--c-switch-status-default-text-color` | `var(--c-sys-color-content-on-default)` | `color` |
| `--c-switch-status-info-color` | `var(--c-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--c-switch-status-info-handle-background-color` | `var(--c-switch-handle-background-color)` | `background` |
| `--c-switch-status-info-handle-color` | `var(--c-switch-status-info-color)` | `color` |
| `--c-switch-status-info-text-color` | `var(--c-sys-color-content-on-info)` | `color` |
| `--c-switch-status-primary-color` | `var(--c-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--c-switch-status-primary-handle-background-color` | `var(--c-switch-handle-background-color)` | `background` |
| `--c-switch-status-primary-handle-color` | `var(--c-switch-status-primary-color)` | `color` |
| `--c-switch-status-primary-text-color` | `var(--c-sys-color-content-on-action)` | `color` |
| `--c-switch-status-secondary-color` | `var(--c-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--c-switch-status-secondary-handle-background-color` | `var(--c-switch-handle-background-color)` | `background` |
| `--c-switch-status-secondary-handle-color` | `var(--c-switch-status-secondary-color)` | `color` |
| `--c-switch-status-secondary-text-color` | `var(--c-sys-color-content-on-secondary)` | `color` |
| `--c-switch-status-success-color` | `var(--c-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--c-switch-status-success-handle-background-color` | `var(--c-switch-handle-background-color)` | `background` |
| `--c-switch-status-success-handle-color` | `var(--c-switch-status-success-color)` | `color` |
| `--c-switch-status-success-text-color` | `var(--c-sys-color-content-on-success)` | `color` |
| `--c-switch-status-tertiary-color` | `var(--c-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--c-switch-status-tertiary-handle-background-color` | `var(--c-switch-handle-background-color)` | `background` |
| `--c-switch-status-tertiary-handle-color` | `var(--c-switch-status-tertiary-color)`<br>`var(--c-sys-color-content-secondary)` (`:root[cedar-theme='dark']`) | `color` |
| `--c-switch-status-tertiary-text-color` | `var(--c-sys-color-content-on-tertiary)` | `color` |
| `--c-switch-status-warning-color` | `var(--c-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--c-switch-status-warning-handle-background-color` | `var(--c-switch-handle-background-color)` | `background` |
| `--c-switch-status-warning-handle-color` | `var(--c-switch-status-warning-color)` | `color` |
| `--c-switch-status-warning-text-color` | `var(--c-sys-color-content-on-warning)` | `color` |
| `--c-switch-text-color` | `var(--c-sys-color-surface-default)` | `color` |
| `--c-switch-tonal-handle-color` | `var(--c-sys-color-surface-default)` | `color` |
| `--c-switch-tonal-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-switch-tonal-track-background-color` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-switch-tonal-unchecked-handle-background-color` | `var(--c-sys-color-content-secondary)` | `background` |
| `--c-switch-track-background-color-active` | `var(--c-sys-color-accent)` | `background`, `border-color` |
| `--c-switch-track-background-color` | `var(--c-sys-color-content-secondary)` | `background` |
| `--c-switch-track-error-background-color` | `var(--c-sys-color-content-danger)` | `background`, `border-color` |
| `--c-switch-width` | `40px` | `min-width` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-switch-border-radius: var(--c-sys-radius-pill);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 动效

内置动效遵循 `prefers-reduced-motion: reduce`；减少动效不会阻止加载状态或关闭事件更新。

### 轨道与滑块颜色

| 变量后缀（--c-switch-） | system 默认角色   | 职责                                     |
| ----------------------- | ----------------- | ---------------------------------------- |
| track-background        | content-secondary | 普通未选中实心轨道                       |
| track-active-background | content-brand     | 选中轨道及键盘焦点环                     |
| track-error-background  | content-danger    | 可交互错误轨道及 tonal 错误边框          |
| handle-background       | surface-default   | 普通／选中／错误滑块底色                 |
| handle-color            | content-brand     | 普通／选中／错误滑块图标色               |
| text-color              | surface-default   | 实心轨道上的文字色                       |
| checked-text-color      | switch-text-color | 选中轨道文字；错误态仍遵循原有前景优先级 |
| tonal-track-background  | surface-muted     | tonal 未选中轨道底色                     |
| tonal-border-color      | content-secondary | tonal 未选中边框及滑块底色               |
| tonal-text-color        | content-secondary | tonal 未选中轨道文字               |
| tonal-handle-color      | surface-default   | tonal 未选中滑块图标               |

默认值引用对应 system 角色，例如 var(--c-sys-color-content-secondary)。tonal 未选中时使用 tonal-text-color / tonal-handle-color；需要全变体定制时请同时覆盖普通和 tonal 前景。可交互错误态使用普通文字／滑块配对，disabled / loading 抑制错误色。自定义轨道颜色需自行验证前景对比。
