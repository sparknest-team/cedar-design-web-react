## API

从 `@cedar-design/ui-react/color-picker` 导入 `ColorPicker`、`ColorPickerProps` 和 `ColorPickerInstance`。样式入口为 `@cedar-design/ui-react/color-picker/style`。

`id`、`className` 等原生属性默认应用于内联面板（`hideTrigger={true}`）或内置触发按钮（`hideTrigger={false}`）；当通过 `children` 传入自定义触发器时，这些属性会应用于弹层面板。需要关联表单标签时，请为自定义触发器单独设置自身的 `id`。

### ColorPicker Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控颜色值字符串。 | `string` | - |
| `defaultValue` | 非受控初始颜色值字符串。 | `string` | - |
| `format` | 颜色序列化输出格式（`hex` 或 `rgb`）。 | `'hex' \| 'rgb'` | `'hex'` |
| `showPreset` | 是否显示预设颜色色板。 | `boolean` | `false` |
| `presetColors` | 自定义预设颜色列表，默认提供内置调色板。 | `readonly string[]` | - |
| `showHistory` | 是否显示历史颜色色板。 | `boolean` | `false` |
| `historyColors` | 历史颜色列表。 | `readonly string[]` | - |
| `disabled` | 是否禁用取色面板与触发器；在表单内未指定时继承表单禁用状态。 | `boolean` | `false` |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `disabledAlpha` | 是否禁用透明（Alpha）通道滑块与透明度输出。 | `boolean` | `false` |
| `size` | 内置触发按钮尺寸（`hideTrigger={false}` 时生效）。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 内置触发按钮表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `showText` | 是否在内置触发按钮中显示当前格式化颜色文本。 | `boolean` | `false` |
| `hideTrigger` | 为 `true` 时直接渲染内联取色面板；设为 `false` 时渲染触发器加下拉弹层面板。 | `boolean` | `true` |
| `triggerProps` | `hideTrigger={false}` 时透传给弹层 `Trigger` 的定位与打开状态配置。 | `Omit<TriggerProps, 'children' \| 'content'>` | - |
| `aria-describedby` | 可访问描述元素 ID，会自动与可见表单错误提示合并。 | `string` | - |
| `id` | 控件元素 ID（自定义触发器模式下作用于弹层面板，除非与触发器自身 `id` 相同）。 | `string` | - |
| `className` | 附加在根面板或内置触发器上的类名。 | `string` | - |

### ColorPicker Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement \| ((scope: { describedBy?: string }) => ReactElement)` | `hideTrigger={false}` 时的自定义触发元素；传入渲染函数时可接收合并后的 `describedBy` 并绑定到自定义触发元素上。 |

### ColorPicker Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string) => void` | 选色变更且格式化结果变化时触发，接收格式化后的颜色字符串。 |
| `onChange` | `(value: string) => void` | 与 `onValueChange` 同步触发，接收格式化后的颜色字符串。 |
| `onOpenChange` | `(open: boolean, value: string) => void` | `hideTrigger={false}` 时弹层打开状态变化时触发，接收新的可见状态及当前格式化颜色值。 |

### ColorPicker Methods

`ref`（类型 `ColorPickerInstance`，即 `HTMLDivElement | HTMLButtonElement`）指向内联取色面板根 `div` 或内置触发 `button` 元素。

## Types

```ts
import {
  ColorPicker,
  type ColorPickerColor,
  type ColorPickerHSV,
  type ColorPickerInstance,
  type ColorPickerProps,
  type ColorPickerRGB,
  type ColorPickerSlots,
  type ColorPickerTriggerScope,
  type ColorPickerTriggerSlotProps,
  type ColorPickerVariant,
} from '@cedar-design/ui-react'
```

```ts
export type ColorPickerVariant = (typeof colorPickerVariants)[number]
export type ColorPickerRGB = ReturnType<typeof import("../_utils/color").hsvToRgb>
export type ColorPickerHSV = ReturnType<typeof import("../_utils/color").rgbToHsv>
export type ColorPickerTriggerScope = ColorPickerTriggerSlotProps
export type ColorPickerInstance = HTMLDivElement | HTMLButtonElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-color-picker-control-bar-alpha-margin-top` | `var(--c-sys-space-8)` | `margin-top` |
| `--c-color-picker-control-bar-border-radius` | `10px` | `border-radius` |
| `--c-color-picker-control-bar-handle-inner-offset` | `var(--c-sys-space-4)` | `height`, `width` |
| `--c-color-picker-control-bar-handle-size` | `var(--c-size-4)` | `height`, `width` |
| `--c-color-picker-control-bar-height` | `14px` | `height` |
| `--c-color-picker-control-bar-width` | `182px` | `width` |
| `--c-color-picker-error-color` | `var(--c-sys-color-status-danger)` | 组件样式 |
| `--c-color-picker-input-background-color` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-color-picker-input-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-color-picker-input-size-lg-padding` | `calc((var(--c-field-size-lg-height) - var(--c-color-picker-preview-size-lg)) / 2) var(--c-sys-space-3)` | `padding` |
| `--c-color-picker-input-size-md-padding` | `calc((var(--c-field-size-md-height) - var(--c-color-picker-preview-size-md)) / 2) var(--c-sys-space-2)` | `padding` |
| `--c-color-picker-input-size-sm-padding` | `calc((var(--c-field-size-sm-height) - var(--c-color-picker-preview-size-sm)) / 2) var(--c-sys-space-2)` | `padding` |
| `--c-color-picker-input-size-xl-padding` | `calc((var(--c-field-size-xl-height) - var(--c-color-picker-preview-size-xl)) / 2) var(--c-sys-space-3)` | `padding` |
| `--c-color-picker-input-size-xs-padding` | `calc((var(--c-field-size-xs-height) - var(--c-color-picker-preview-size-xs)) / 2) var(--c-sys-space-2)` | `padding` |
| `--c-color-picker-palette-handle-border-size` | `var(--c-border-width-2)` | `border` |
| `--c-color-picker-palette-handle-size` | `var(--c-size-4)` | `height`, `width` |
| `--c-color-picker-palette-height` | `178px` | `height` |
| `--c-color-picker-panel-affix-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-color-picker-panel-alpha-input-width` | `52px` | `width` |
| `--c-color-picker-panel-background-color` | `var(--c-sys-color-surface-page)` | `background-color` |
| `--c-color-picker-panel-block-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-color-picker-panel-block-margin` | `var(--c-sys-space-5)` | `margin` |
| `--c-color-picker-panel-block-size` | `var(--c-size-4)` | `height`, `width` |
| `--c-color-picker-panel-border-color` | `var(--c-sys-color-border-default)` | `border`, `border-inline-end`, `border-inline-start`, `border-top` |
| `--c-color-picker-panel-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-color-picker-panel-box-shadow` | `var(--c-sys-shadow-md)` | `box-shadow` |
| `--c-color-picker-panel-checker-size` | `var(--c-sys-space-4)` | `background-size` |
| `--c-color-picker-panel-colors-empty-margin-vertical` | `var(--c-sys-space-8)` | `margin` |
| `--c-color-picker-panel-colors-list-margin` | `calc(-1 * var(--c-sys-space-4)) calc(-1 * var(--c-sys-space-2)) 0` | `margin` |
| `--c-color-picker-panel-colors-section-margin-top` | `var(--c-sys-space-8)` | `margin-top` |
| `--c-color-picker-panel-colors-wrapper-margin-top` | `var(--c-sys-space-6)` | `margin-top` |
| `--c-color-picker-panel-empty-font-size` | `var(--c-sys-font-size-md)` | `font-size` |
| `--c-color-picker-panel-format-padding-left` | `var(--c-sys-space-4)` | `padding-inline-start` |
| `--c-color-picker-panel-format-select-width` | `58px` | `width` |
| `--c-color-picker-panel-input-group-margin-left` | `var(--c-sys-space-8)` | `margin-inline-start` |
| `--c-color-picker-panel-input-margin-top` | `var(--c-sys-space-8)` | `margin-top` |
| `--c-color-picker-panel-input-padding-horizontal` | `var(--c-sys-space-5)` | `padding` |
| `--c-color-picker-panel-padding` | `var(--c-sys-space-8)` | `padding` |
| `--c-color-picker-panel-preview-size` | `var(--c-size-10)` | `font-size`, `height`, `width` |
| `--c-color-picker-panel-section-title-font-size` | `var(--c-sys-font-size-xs)` | `font-size` |
| `--c-color-picker-panel-section-title-font-weight` | `var(--c-sys-font-weight-regular)` | `font-weight` |
| `--c-color-picker-panel-width` | `260px` | `width` |
| `--c-color-picker-preview-border-color` | `var(--c-sys-color-border-default)` | `border` |
| `--c-color-picker-preview-border-size` | `var(--c-sys-border-width)` | `border` |
| `--c-color-picker-preview-size-lg` | `26px` | `height`, `padding`, `width` |
| `--c-color-picker-preview-size-md` | `var(--c-size-6)` | `height`, `padding`, `width` |
| `--c-color-picker-preview-size-sm` | `22px` | `height`, `padding`, `width` |
| `--c-color-picker-preview-size-xl` | `32px` | `height`, `padding`, `width` |
| `--c-color-picker-preview-size-xs` | `var(--c-size-4)` | `height`, `padding`, `width` |
| `--c-color-picker-status-danger-color` | `var(--c-sys-color-status-danger)` | `background-color`, `border-bottom`, `border-color`, `box-shadow` |
| `--c-color-picker-status-info-color` | `var(--c-sys-color-status-info)` | `background-color`, `border-bottom`, `border-color`, `box-shadow` |
| `--c-color-picker-status-primary-color` | `var(--c-sys-color-action-primary)` | `background-color`, `border-bottom`, `border-color`, `box-shadow` |
| `--c-color-picker-status-secondary-color` | `var(--c-sys-color-content-secondary)` | `background-color`, `border-bottom`, `border-color`, `box-shadow` |
| `--c-color-picker-status-success-color` | `var(--c-sys-color-status-success)` | `background-color`, `border-bottom`, `border-color`, `box-shadow` |
| `--c-color-picker-status-tertiary-color` | `var(--c-sys-color-content-tertiary)` | `background-color`, `border-bottom`, `border-color`, `box-shadow` |
| `--c-color-picker-status-warning-color` | `var(--c-sys-color-status-warning)` | `background-color`, `border-bottom`, `border-color`, `box-shadow` |
| `--c-color-picker-value-font-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-color-picker-value-font-color-disabled` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-color-picker-value-font-size` | `var(--c-field-size-md-font-size)` | `font-size` |
| `--c-color-picker-value-margin-left` | `var(--c-sys-space-2)` | `margin-inline-start` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-color-picker-control-bar-alpha-margin-top: var(--c-sys-space-8);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
