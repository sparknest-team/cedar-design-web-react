## API

从 `@cedar-design/ui-react/field-decorator` 导入 `FieldDecorator`、`FieldDecoratorProps` 和 `FieldDecoratorInstance`，从 `@cedar-design/ui-react/field-decorator/style` 导入样式。`FieldDecorator` 为子控件提供边框、浮动标签、加载提示及前后装饰，当前字段状态由内部控件或外层表单传入。

组合控件可自行维护可访问名称；例如 `Date` 将浮动提示作为视觉提示，由内部输入控件承载原生名称和说明。通用样式可通过 `--c-field-*` CSS 变量定制，输入光标样式请直接设置在实际原生输入控件上。

### FieldDecorator Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `tag` | 外层包裹容器渲染的 HTML 标签名。 | `'div' \| 'span'` | `'div'` |
| `title` | 外层容器的原生悬停提示（`title` 属性）。 | `string` | - |
| `id` | 字段关联 ID；将相同 `id` 传给内部原生子控件，可使可见浮动标签与该子控件关联。 | `string` | - |
| `placeholder` | 启用 `hint` 时渲染为浮动标签文本。 | `string` | - |
| `hint` | 是否启用浮动标签呈现。 | `boolean` | `false` |
| `hintCenter` | 未上浮时标签是否垂直居中；多行输入布局请设为 `false`。 | `boolean` | `true` |
| `value` | 当前字段值，用于在有值时使浮动标签上浮并控制清空按钮显隐。数字 `0` 和布尔 `false` 视为有值；空数组 `[]`、空字符串 `""`、`null` 和 `undefined` 视为无值。 | `unknown` | - |
| `focused` | 内部控件是否处于聚焦状态（聚焦时浮动标签上浮并展示聚焦边框/边线）。 | `boolean` | `false` |
| `composing` | 内部控件是否正在进行输入法组合输入（组字期间浮动标签同样上浮）。 | `boolean` | `false` |
| `disabled` | 是否应用禁用外观；原生禁用状态与无障碍说明需同步设置在实际控件上。 | `boolean` | `false` |
| `readOnly` | 是否应用只读外观；原生只读属性需设置在实际控件上。 | `boolean` | `false` |
| `status` | 语义色彩状态；控制外框、底线、填充与聚焦光环色 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `size` | 字段外壳尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 字段外壳视觉变体。 | `'outline' \| 'filled' \| 'standard'` | `'outline'` |
| `clearable` | 当字段可编辑（非禁用且非只读）且有值时，是否显示清空按钮。 | `boolean` | `false` |
| `loading` | 设置外壳的忙碌加载反馈；内部控件是否禁用仍独立控制。 | `boolean` | `false` |
| `loadingMode` | 加载指示模式：`'default'` 显示可自定义图标的行内指示器，`'line'` 在控件底部显示进度线。 | `'default' \| 'line'` | `'default'` |
| `cursor` | 未禁用状态下外壳的鼠标指针样式。 | `CSSProperties['cursor']` | - |

### FieldDecorator Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 包裹在装饰外壳内的实际原生或自定义输入控件。 |
| `prefix` | `ReactNode` | 控件前部装饰节点。 |
| `suffix` | `ReactNode` | 控件后部装饰节点。 |
| `loadingIcon` | `ReactNode` | `loadingMode="default"` 时的自定义加载图标节点。 |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | 自定义清空按钮渲染函数；在自定义按钮上展开 `scope.buttonProps` 可完整保留无障碍名称、焦点及点击清空行为。 |

### FieldDecorator Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClear` | `(event: MouseEvent<HTMLElement>) => void` | 点击清空按钮时触发，请求调用方清空字段值。 |

### FieldDecorator Methods

`ref`（类型 `FieldDecoratorInstance`，即 `HTMLElement`）指向外层包裹 `div` 或 `span` 元素。

## Types

```ts
import {
  FieldDecorator,
  type FieldDecoratorInstance,
  type FieldDecoratorLoadingMode,
  type FieldDecoratorLoadingProps,
  type FieldDecoratorOpenTriggerTarget,
  type FieldDecoratorProps,
  type FieldDecoratorSize,
  type FieldDecoratorVariant,
} from '@cedar-design/ui-react'
```

```ts
export type FieldDecoratorLoadingMode = (typeof fieldLoadingModes)[number]
export type FieldDecoratorVariant = NonNullable<InputProps["variant"]>
export type FieldDecoratorSize = NonNullable<InputProps["size"]>
export type FieldDecoratorInstance = HTMLElement
export type FieldDecoratorOpenTriggerTarget = "field" | "icon"
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-field-blur-color` | `var(--c-sys-color-content-tertiary)` | `border-bottom`, `color` |
| `--c-field-border-radius` | `var(--c-sys-control-border-radius)` | `border-end-end-radius`, `border-end-start-radius`, `border-radius`, `border-start-end-radius`, `border-start-start-radius` |
| `--c-field-border-width` | `var(--c-sys-control-border-width)` | `border`, `border-bottom`, `margin-inline-start`, `margin-left`, `min-height`, `outline`, `padding-inline-start` |
| `--c-field-box-shadow` | `none` | `box-shadow` |
| `--c-field-caret-color` | `currentColor` | `caret-color` |
| `--c-field-clear-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-field-clear-icon-size` | `12px` | `font-size` |
| `--c-field-clear-padding` | `2px` | `padding` |
| `--c-field-clear-border-radius` | `50%` | `border-radius` |
| `--c-field-clear-visibility` | `hidden` | `visibility` |
| `--c-field-content-gap` | `8px` | `gap`, `padding-inline-end`, `padding-inline-start` |
| `--c-field-content-padding-vertical` | `5px` | `top` |
| `--c-field-control-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-field-control-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `-webkit-text-fill-color`, `color` |
| `--c-field-error-color` | `var(--c-sys-color-status-danger)` | 组件样式 |
| `--c-field-color-focus` | `var(--c-sys-color-accent)` | `border-bottom`, `border-bottom-color`, `color`, `outline` |
| `--c-field-hint-duration` | `0.2s` | `transition` |
| `--c-field-hint-scale` | `0.75` | `font-size`, `top`, `transform` |
| `--c-field-hint-space` | `4px` | `padding`, `padding-inline-start` |
| `--c-field-icon-size` | `14px` | `font-size` |
| `--c-field-line-height` | `1.5` | `line-height`, `top` |
| `--c-field-loading-color` | `var(--c-field-color-focus)` | `color` |
| `--c-field-loading-duration` | `1s` | `animation` |
| `--c-field-loading-line-size` | `2px` | `height` |
| `--c-field-padding-horizontal` | `12px` | `inset-inline-start`, `margin-inline-end`, `margin-inline-start`, `max-width`, `padding`, `padding-inline-end`, `padding-inline-start`, `width` |
| `--c-field-placeholder-text-color` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-field-prefix-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-field-size-lg-font-size` | `14px` | `font-size` |
| `--c-field-size-lg-height` | `var(--c-sys-control-height-md)` | `flex`, `height`, `min-height`, `padding` |
| `--c-field-size-md-font-size` | `14px` | `font-size` |
| `--c-field-size-md-height` | `var(--c-sys-control-height-sm)` | `flex`, `height`, `min-height`, `padding` |
| `--c-field-size-sm-font-size` | `14px` | `font-size` |
| `--c-field-size-sm-height` | `var(--c-sys-control-height-xs)` | `flex`, `height`, `min-height`, `padding` |
| `--c-field-size-xl-font-size` | `16px` | `font-size` |
| `--c-field-size-xl-height` | `var(--c-sys-control-height-xl)` | `flex`, `height`, `min-height`, `padding` |
| `--c-field-size-xs-font-size` | `12px` | `font-size` |
| `--c-field-size-xs-height` | `calc(var(--c-sys-control-height-xs) - 4px)` | `flex`, `height`, `min-height`, `padding` |
| `--c-field-status-danger-background-color` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | `background` |
| `--c-field-status-danger-color` | `var(--c-sys-color-status-danger)` | `border-bottom-color`, `border-color`, `color` |
| `--c-field-status-info-background-color` | `color-mix(in srgb, var(--c-field-status-info-color) 12%, var(--c-field-variant-filled-background-color))` | `background` |
| `--c-field-status-info-color` | `var(--c-sys-color-status-info)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--c-field-status-primary-background-color` | `color-mix(in srgb, var(--c-field-status-primary-color) 12%, var(--c-field-variant-filled-background-color))` | `background` |
| `--c-field-status-primary-color` | `var(--c-sys-color-action-primary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--c-field-status-secondary-background-color` | `color-mix(in srgb, var(--c-field-status-secondary-color) 10%, var(--c-field-variant-filled-background-color))` | `background` |
| `--c-field-status-secondary-color` | `var(--c-sys-color-content-secondary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--c-field-status-success-background-color` | `color-mix(in srgb, var(--c-field-status-success-color) 12%, var(--c-field-variant-filled-background-color))` | `background` |
| `--c-field-status-success-color` | `var(--c-sys-color-status-success)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--c-field-status-tertiary-background-color` | `color-mix(in srgb, var(--c-field-status-tertiary-color) 10%, var(--c-field-variant-filled-background-color))` | `background` |
| `--c-field-status-tertiary-color` | `var(--c-sys-color-content-tertiary)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--c-field-status-warning-background-color` | `color-mix(in srgb, var(--c-field-status-warning-color) 12%, var(--c-field-variant-filled-background-color))` | `background` |
| `--c-field-status-warning-color` | `var(--c-sys-color-status-warning)` | `background`, `border-bottom-color`, `border-color`, `color` |
| `--c-field-suffix-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-field-variant-filled-background-color` | `var(--c-sys-color-surface-muted)` | `background` |
| `--c-field-variant-filled-background-color-disabled` | `var(--c-sys-color-fill-subtle)` | `background` |
| `--c-field-variant-filled-background-color-error` | `color-mix(in srgb, var(--c-sys-color-status-danger) var(--c-sys-recipe-tonal-mix), var(--c-sys-color-surface-default))` | 组件样式 |
| `--c-field-variant-filled-background-color-focus` | `var(--c-sys-color-fill-default)` | `background`, `background-color` |
| `--c-field-variant-filled-background-color-hover` | `var(--c-sys-color-state-hover)` | `background` |
| `--c-field-variant-filled-line-color` | `transparent` | `border-bottom` |
| `--c-field-variant-filled-line-size` | `1px` | `border-bottom` |
| `--c-field-variant-outline-background-color` | `transparent` | `background`, `background-color` |
| `--c-field-variant-outline-border-color` | `var(--c-sys-color-border-default)` | `border`, `border-color` |
| `--c-field-variant-outline-border-color-disabled` | `var(--c-sys-color-border-subtle)` | `border-color` |
| `--c-field-variant-outline-border-color-error` | `var(--c-sys-color-status-danger)` | 组件样式 |
| `--c-field-variant-outline-border-color-focus` | `var(--c-sys-color-accent)` | `border-color` |
| `--c-field-variant-outline-border-color-hover` | `color-mix(in srgb, var(--c-field-variant-outline-border-color) 80%, var(--c-sys-color-border-strong))` | `border-color` |
| `--c-field-variant-standard-line-color` | `var(--c-field-blur-color)` | `border-bottom` |
| `--c-field-variant-standard-line-color-disabled` | `var(--c-sys-color-border-subtle)` | `border-bottom-color` |
| `--c-field-variant-standard-line-color-error` | `var(--c-field-error-color)` | 组件样式 |
| `--c-field-variant-standard-line-color-focus` | `var(--c-field-color-focus)` | `border-bottom`, `border-bottom-color` |
| `--c-field-variant-standard-line-size` | `1px` | `border-bottom` |
| `--c-field-variant-standard-line-size-focus` | `2px` | `border-bottom`, `border-bottom-width` |
| `--c-search-icon-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-search-icon-size` | `14px` | `font-size` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-field-blur-color: var(--c-sys-color-content-tertiary);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->

### 样式定制

以下后缀分别加上 `--c-field-` / `--mp-field-`：`status-danger-color` 与 `status-danger-background` 控制 danger（含校验失败）状态下的边框、底线、填充与图标文本颜色；`variant-standard-line-color-disabled` 控制 standard 禁用底线，默认引用 system border-subtle。禁用优先于状态色、hover 和 focus，均支持局部覆盖。
