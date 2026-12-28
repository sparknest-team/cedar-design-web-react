## API

从 `@cedar-design/ui-react/checkbox` 导入 `Checkbox`、`CheckboxGroup`、`CheckboxValue`、`CheckboxInstance` 和 `CheckboxGroupInstance`。按需样式入口为 `@cedar-design/ui-react/checkbox/style`。

原生表单重置时，非受控项静默恢复默认值且不触发选择回调，受控项保留当前已接受的值；若分组内的选项分属不同原生表单，重置某个表单仅恢复该表单所属的选项。

### Checkbox Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `checked` | 独立复选框的受控模型，支持布尔值（记录勾选状态）或数组集合（勾选时增删当前项的 `value`）；位于分组内时由 `CheckboxGroup` 接管模型。 | `boolean \| CheckboxValue[] \| null` | - |
| `defaultChecked` | 独立复选框的非受控初始选中模型。 | `boolean \| CheckboxValue[] \| null` | `false` |
| `value` | 当前复选框代表的值，用于数组模型或 `CheckboxGroup` 识别该选项。 | `CheckboxValue`（`string \| number \| boolean`） | `true` |
| `variant` | 复选框外观变体；分组设置优先 | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | 分段控件尺寸（`xs`–`xl`）；未设置时继承分组或表单 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | 选中态语义色彩状态；未设置时继承分组 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `indeterminate` | 半选（混合）状态；原生输入元素负责已选和半选状态同步，取消原生点击事件后，控件会在事件结束后恢复为已提交的受控勾选与半选状态。 | `boolean` | `false` |
| `disabled` | 是否禁用；未设置时继承分组或表单状态。 | `boolean` | - |
| `readOnly` | 是否只读；只读输入框仍可获得键盘焦点。 | `boolean` | - |
| `uninjectGroupContext` | 挂载时设为 `true` 可使该子复选框脱离外层 `CheckboxGroup` 上下文独立管理。 | `boolean` | `false` |
| `iconSize` | 复选图标尺寸。 | `number \| string` | - |
| `checkedColor` | 选中或半选状态下的自定义图标颜色。 | `string` | - |
| `uncheckedColor` | 未选中状态下的自定义图标颜色。 | `string` | - |
| `ripple` | 是否开启操作水波纹反馈。 | `boolean` | `true` |
| `name` | 原生 `input` 名称；子项未提供 `name` 时继承外层 `CheckboxGroup` 的 `name`。 | `string` | - |
| `form` | 关联外部原生表单元素的 `id`。 | `string` | - |
| `required` | 原生必填标记。 | `boolean` | - |
| `aria-label` | 原生可访问名称；当可见文本或自定义图标无法命名输入时请提供此属性。 | `string` | - |
| `ariaLabel` | 可访问名称的驼峰属性别名。 | `string` | - |
| `editMode` | 字段编辑模式；使用 `'click'` 或 `'dblclick'` 启用延迟弹层编辑。弹层打开后连续操作会逐次更新最新草稿，取消弹层后已排队的点击和按键事件会被丢弃。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑器的受控展开状态。 | `boolean` | - |
| `defaultOpen` | 延迟编辑器的非受控初始展开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑器的挂载容器，传 `false` 原地渲染。 | `PopupContainer` | - |
| `beforeCommit` | 延迟编辑提交前的异步或同步守卫。 | `FormBeforeFieldCommit<boolean \| CheckboxValue[] \| null>` | - |
| `clearable` | 延迟编辑或字段呈现中是否允许清空。 | `boolean` | `false` |
| `emptyValues` | 判定为空值的列表。 | `readonly unknown[]` | - |
| `emptyValue` | 清空操作产出的目标模型值。 | `boolean \| CheckboxValue[] \| null \| (() => boolean \| CheckboxValue[] \| null)` | - |
| `readPretty` | 是否启用阅读态展示。 | `boolean` | - |
| `emptyText` | 阅读态下空值的回退展示文案。 | `string` | - |

### Checkbox Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode \| ((state: { checked: boolean }) => ReactNode)` | 复选框标签内容，支持传入渲染函数动态读取当前 `checked` 状态。 |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | 替换整个可见复选控件外观；替换掉可见标签时请同时提供可访问名称。 |
| `checkedIcon` | `ReactNode` | 自定义选中状态的图标节点。 |
| `uncheckedIcon` | `ReactNode` | 自定义未选中状态的图标节点。 |
| `indeterminateIcon` | `ReactNode` | 自定义半选状态的图标节点。 |
| `renderRead` | `(value: boolean \| CheckboxValue[] \| null, text: string) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### Checkbox Events

输入法组字期间，`Enter` 和空格键交由输入法处理，不会误触发复选切换。

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean \| CheckboxValue[] \| null) => void` | 模型更新通知，调用时机先于 `onChange`。 |
| `onChange` | `(checked: boolean \| CheckboxValue[] \| null, event?: Event) => void` | 勾选变更通知，存在触发源原生事件时作为第二参数传入。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑器展开状态变化时触发。 |

### Checkbox Methods

通过 `ref`（类型 `CheckboxInstance`）调用以下实例方法。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `toggle` | `(checked?: boolean) => void` | 切换复选框状态，或显式切换到指定的布尔勾选状态。 |
| `focus` | `(options?: FocusOptions) => void` | 使底层复选输入获得焦点。 |
| `blur` | `() => void` | 使底层复选输入失去焦点。 |

### CheckboxGroup Props

`Checkbox.Group` 与 `CheckboxGroup` 指向同一复选框组组件，可通过 `options` 生成选项或直接包裹子 `Checkbox`。

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控已选值数组。 | `CheckboxValue[] \| null` | - |
| `defaultValue` | 非受控初始已选值数组。 | `CheckboxValue[]` | `[]` |
| `max` | 最多可勾选的项数上限（非负整数）。 | `number` | - |
| `variant` | 复选框组外观变体 | `'default' \| 'capsule' \| 'enclosed' \| 'outline'` | `'default'` |
| `size` | 复选框组尺寸（`xs`–`xl`）；未设置时继承表单 | `ComponentSize`<br>`'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `undefined` |
| `status` | 组内选中项继承的语义色彩状态 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `orientation` | 分组选项的横向或纵向排列方向。 | `'horizontal' \| 'vertical'` | - |
| `block` | 是否撑满父容器宽度；分段外观水平排列时各选项等宽分布。 | `boolean` | `false` |
| `options` | 支持原始值数组、选项对象数组，或接收空查询与 `{ signal }` 的异步加载函数。 | `ChoiceOptions` | - |
| `fieldNames` | 映射选项对象中的 `value`、`label`、`disabled`、`readonly` 和 `indeterminate` 字段名。 | `ChoiceFieldNames` | - |
| `disabled` | 整组禁用状态；未设置时继承表单状态。 | `boolean` | - |
| `readOnly` | 整组只读状态；未设置时继承表单状态。 | `boolean` | - |
| `name` | 为未单独指定 `name` 的组内子复选框提供共享的原生 `name`。 | `string` | - |
| `aria-label` | 复选框组根容器的可访问名称。 | `string` | - |
| `ariaLabel` | 可访问名称的驼峰属性别名。 | `string` | - |
| `editMode` | 分组字段编辑模式。 | `'direct' \| 'click' \| 'dblclick'` | `'direct'` |
| `open` | 延迟编辑器的受控展开状态。 | `boolean` | - |
| `defaultOpen` | 延迟编辑器的非受控初始展开状态。 | `boolean` | `false` |
| `popupContainer` | 延迟编辑器的挂载容器。 | `PopupContainer` | - |
| `beforeCommit` | 延迟编辑提交前的守卫函数。 | `FormBeforeFieldCommit<CheckboxValue[] \| null>` | - |
| `clearable` | 是否支持清空组选择。 | `boolean` | `false` |
| `emptyValues` | 判定为空值的列表。 | `readonly unknown[]` | - |
| `emptyValue` | 清空操作产出的模型值。 | `CheckboxValue[] \| null \| (() => CheckboxValue[] \| null)` | - |
| `readPretty` | 是否启用阅读态展示。 | `boolean` | - |
| `emptyText` | 阅读态下空值的回退展示文案。 | `string` | - |

### CheckboxGroup Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 手动声明的子级 `Checkbox` 节点。 |
| `renderLabel` | `(state: { data: CheckboxOption; checked: boolean }) => ReactNode` | 根据选项数据与当前勾选状态自定义渲染每个选项的标签。 |
| `renderCheckbox` | `(state: { checked: boolean; disabled: boolean; indeterminate: boolean }) => ReactNode` | 统一替换组内各个复选框的可见控件外观。 |
| `renderRead` | `(value: CheckboxValue[] \| null, text: string) => ReactNode` | 自定义分组在阅读态（`readPretty`）下的展示内容。 |

### CheckboxGroup Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: CheckboxValue[] \| null) => void` | 分组已选数组更新时触发，先于 `onChange` 调用。 |
| `onChange` | `(value: CheckboxValue[] \| null, event?: Event) => void` | 分组已选数组变化时触发，携带可选的底层原生事件。 |
| `onLoadError` | `(error: unknown) => void` | 异步 `options` 加载函数失败时触发。 |
| `onOpenChange` | `(open: boolean) => void` | 分组延迟编辑器展开状态变化时触发。 |

### CheckboxGroup Methods

通过 `ref`（类型 `CheckboxGroupInstance`）调用以下批量选择方法。受控模式下由父组件决定是否采纳返回的建议数组。

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `checkAll` | `() => CheckboxValue[]` | 全选所有可编辑候选项并返回本次建议的数组，自动遵守 `max` 上限并保留处于禁用或只读状态的已有勾选项。 |
| `inverseAll` | `() => CheckboxValue[]` | 反选所有可编辑候选项并返回本次建议的数组，自动遵守 `max` 上限并保留处于禁用或只读状态的已有勾选项。 |

## Types

```ts
import {
  CheckboxGroup,
  Checkbox,
  type CheckboxExpose,
  type CheckboxGroupExpose,
  type CheckboxGroupInstance,
  type CheckboxGroupProps,
  type CheckboxGroupSlots,
  type CheckboxInstance,
  type CheckboxOption,
  type CheckboxProps,
  type CheckboxSlots,
  type CheckboxValue,
  type CheckboxVariant,
  type ChoiceFieldNames,
} from '@cedar-design/ui-react'
```

```ts
export type CheckboxValue = string | number | boolean
export type CheckboxVariant = (typeof checkboxVariants)[number]
export type CheckboxInstance = CheckboxExpose
export type CheckboxGroupInstance = CheckboxGroupExpose
```

## CSS Variables

内置 CSS 过渡遵循 `prefers-reduced-motion: reduce`。关闭过渡不改变最终显隐、选中／展开状态及事件语义；插槽内自定义动画由应用自行控制。

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-checkbox-action-padding` | `5px` | `padding` |
| `--c-checkbox-animation-duration` | `var(--c-sys-motion-duration-slow)` | `transition` |
| `--c-checkbox-control-background-color` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-checkbox-control-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-checkbox-control-border-width` | `var(--c-sys-border-width)` | `border` |
| `--c-checkbox-control-color` | `var(--c-sys-color-border-default)` | `border-color`, `color` |
| `--c-checkbox-control-color-checked` | `var(--c-sys-color-accent)` | `background`, `border-color`, `color` |
| `--c-checkbox-control-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-checkbox-control-color-error` | `var(--c-sys-color-content-danger)` | 组件样式 |
| `--c-checkbox-control-size` | `14px` | `height`, `width` |
| `--c-checkbox-group-gap` | `var(--c-sys-space-6)` | `gap` |
| `--c-checkbox-label-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-checkbox-label-gap` | `var(--c-sys-space-4)` | `margin-inline-start` |
| `--c-checkbox-label-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-checkbox-label-text-color-disabled` | `var(--c-sys-color-content-disabled)` | `color` |
| `--c-checkbox-mark-color` | `var(--c-sys-color-surface-default)` | `background-color`, `color` |
| `--c-checkbox-outline-border-radius` | `var(--c-sys-control-border-radius)` | `border-radius` |
| `--c-checkbox-segment-border-radius` | `var(--c-sys-control-border-radius)` | `border-radius` |
| `--c-checkbox-status-danger-color` | `var(--c-sys-color-status-danger)` | `background`, `border-color`, `box-shadow`, `color` |
| `--c-checkbox-status-danger-text-color` | `var(--c-sys-color-content-on-danger)` | `background-color`, `color` |
| `--c-checkbox-status-default-color` | `var(--c-sys-color-status-default)` | `background`, `border-color`, `color` |
| `--c-checkbox-status-default-text-color` | `var(--c-sys-color-content-on-default)` | `background-color`, `color` |
| `--c-checkbox-status-info-color` | `var(--c-sys-color-status-info)` | `background`, `border-color`, `color` |
| `--c-checkbox-status-info-text-color` | `var(--c-sys-color-content-on-info)` | `background-color`, `color` |
| `--c-checkbox-status-primary-color` | `var(--c-sys-color-action-primary)` | `background`, `border-color`, `color` |
| `--c-checkbox-status-primary-text-color` | `var(--c-sys-color-content-on-action)` | `background-color`, `color` |
| `--c-checkbox-status-secondary-color` | `var(--c-sys-color-status-secondary)` | `background`, `border-color`, `color` |
| `--c-checkbox-status-secondary-text-color` | `var(--c-sys-color-content-on-secondary)` | `background-color`, `color` |
| `--c-checkbox-status-success-color` | `var(--c-sys-color-status-success)` | `background`, `border-color`, `color` |
| `--c-checkbox-status-success-text-color` | `var(--c-sys-color-content-on-success)` | `background-color`, `color` |
| `--c-checkbox-status-tertiary-color` | `var(--c-sys-color-status-tertiary)` | `background`, `border-color`, `color` |
| `--c-checkbox-status-tertiary-text-color` | `var(--c-sys-color-content-on-tertiary)` | `background-color`, `color` |
| `--c-checkbox-status-warning-color` | `var(--c-sys-color-status-warning)` | `background`, `border-color`, `color` |
| `--c-checkbox-status-warning-text-color` | `var(--c-sys-color-content-on-warning)` | `background-color`, `color` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-checkbox-action-padding: 5px;
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
