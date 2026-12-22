## API

从 `@cedar-design/ui-react/color` 导入 `Color`、`ColorProps` 和 `ColorInstance`。样式入口为 `@cedar-design/ui-react/color/style`。

### Color Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `value` | 受控颜色字符串或配置的空值。 | `string \| null` | - |
| `defaultValue` | 非受控初始颜色字符串。 | `string` | - |
| `format` | 输出颜色字符串格式。 | `'hex' \| 'rgb'` | - |
| `disabledAlpha` | 是否禁用不透明度（Alpha）通道编辑。 | `boolean` | `false` |
| `size` | 颜色触发器控件尺寸。 | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` |
| `variant` | 触发器表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 | `'filled' \| 'outline' \| 'standard'` | `'outline'` |
| `showText` | 是否在触发器内展示格式化后的颜色文本。 | `boolean` | `false` |
| `showPreset` | 是否在取色面板中显示预设色板。 | `boolean` | `false` |
| `presetColors` | 自定义预设颜色列表。 | `readonly string[]` | - |
| `showHistory` | 是否在取色面板中显示历史使用色板。 | `boolean` | `false` |
| `historyColors` | 历史使用颜色列表。 | `readonly string[]` | - |
| `disabled` | 是否禁用字段；未设置时继承表单状态。 | `boolean` | - |
| `status` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 | `SemanticStatus`<br>`'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `undefined` |
| `readOnly` | 是否只读；未设置时继承表单状态。 | `boolean` | - |
| `colorPickerProps` | 向底层 `ColorPicker` 透传的额外属性。 | `Partial<ColorPickerProps>` | `{}` |
| `aria-label` | 为颜色字段提供可访问名称。 | `string` | - |
| `editMode` | 编辑模式；默认 `'direct'` 直接修改，设为 `'click'` 或 `'dblclick'` 启用延迟弹层草稿编辑，确认后才发布正式值。 | `'direct' \| 'click' \| 'dblclick'` | - |
| `open` | 受控浮层或延迟编辑器的打开状态。 | `boolean` | - |
| `defaultOpen` | 非受控初始打开状态。 | `boolean` | `false` |
| `popupContainer` | 取色浮层或延迟编辑器的挂载位置；传 `false` 原地渲染。 | `PopupContainer` | - |
| `beforeCommit` | 延迟编辑模式中确认提交前执行的守卫函数，可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 处理取消。 | `FormBeforeFieldCommit<string \| null \| undefined>` | - |
| `readPretty` | 是否开启只读阅读态展示；未设置时继承表单状态。 | `boolean` | - |
| `emptyText` | 阅读态下空值的回退展示文案。 | `string` | - |
| `emptyValues` | 判定为空值的列表，覆盖继承的表单空值规则。 | `readonly unknown[]` | - |
| `clearable` | 延迟编辑弹层中是否提供清空动作。 | `boolean` | `false` |
| `emptyValue` | 清空动作产出的颜色空值。 | `string \| null \| undefined \| (() => string \| null \| undefined)` | - |

### Color Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderRead` | `(value: string \| null \| undefined, text: string) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### Color Events

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null \| undefined) => void` | 颜色更新或延迟草稿确认后触发，接收最新发布值。 |
| `onChange` | `(value: string \| null \| undefined) => void` | 与 `onValueChange` 同步触发，接收最新发布值。 |
| `onOpenChange` | `(open: boolean) => void` | 取色浮层或延迟编辑器展开状态变化时触发。 |

### Color Methods

`ref`（类型 `ColorInstance`，同 `ColorPickerInstance`）根据当前呈现方式指向内置颜色触发按钮或取色编辑面板根元素。

## Types

```ts
import {
  Color,
  type ColorInstance,
  type ColorProps,
  type ColorValue,
  type ColorVariant,
} from '@cedar-design/ui-react'
```

```ts
export type ColorVariant = ColorPickerVariant
export type ColorValue = string | null | undefined
```

## CSS Variables

<!-- component-css-variables:start -->

本组件未声明独立的公共 CSS 变量。请使用本页公开的配置与布局入口。 组合控件的外观复用 `color-picker` 的公共变量；共享变量可能同时影响同一 DOM 子树中的其他控件。

内部自定义属性与测量中间值属于实现细节，不作为业务定制 API。

<!-- component-css-variables:end -->
