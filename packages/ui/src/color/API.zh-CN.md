## Color API

从 `@cedar-design/ui-react/color` 导入 `Color`、`ColorProps` 和 `ColorInstance`。样式入口为 `@cedar-design/ui-react/color/style`。

### Color 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string \| null` | - | 受控颜色字符串或配置的空值。 |
| `defaultValue` | `string` | - | 非受控初始颜色字符串。 |
| `format` | `'hex' \| 'rgb'` | - | 输出颜色字符串格式。 |
| `disabledAlpha` | `boolean` | `false` | 是否禁用不透明度（Alpha）通道编辑。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 颜色触发器控件尺寸。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 触发器表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 |
| `error` | `boolean` | - | 是否显式呈现错误状态；省略时继承表单校验状态。 |
| `showText` | `boolean` | `false` | 是否在触发器内展示格式化后的颜色文本。 |
| `showPreset` | `boolean` | `false` | 是否在取色面板中显示预设色板。 |
| `presetColors` | `readonly string[]` | - | 自定义预设颜色列表。 |
| `showHistory` | `boolean` | `false` | 是否在取色面板中显示历史使用色板。 |
| `historyColors` | `readonly string[]` | - | 历史使用颜色列表。 |
| `disabled` | `boolean` | - | 是否禁用字段；未设置时继承表单状态。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `readOnly` | `boolean` | - | 是否只读；未设置时继承表单状态。 |
| `colorPickerProps` | `Partial<ColorPickerProps>` | `{}` | 向底层 `ColorPicker` 透传的额外属性。 |
| `aria-label` | `string` | - | 为颜色字段提供可访问名称。 |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | - | 编辑模式；默认 `'direct'` 直接修改，设为 `'click'` 或 `'dblclick'` 启用延迟弹层草稿编辑，确认后才发布正式值。 |
| `open` | `boolean` | - | 受控浮层或延迟编辑器的打开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控初始打开状态。 |
| `popupContainer` | `PopupContainer` | - | 取色浮层或延迟编辑器的挂载位置；传 `false` 原地渲染。 |
| `beforeCommit` | `BeforeFieldCommit<string \| null \| undefined>` | - | 延迟编辑模式中确认提交前执行的守卫函数，可返回布尔值、`Promise` 或调用 `done`，并可通过 `context.signal` 处理取消。 |
| `readPretty` | `boolean` | - | 是否开启只读阅读态展示；未设置时继承表单状态。 |
| `emptyText` | `string` | - | 阅读态下空值的回退展示文案。 |
| `emptyValues` | `readonly unknown[]` | - | 判定为空值的列表，覆盖继承的表单空值规则。 |
| `clearable` | `boolean` | `false` | 延迟编辑弹层中是否提供清空动作。 |
| `emptyValue` | `string \| null \| undefined \| (() => string \| null \| undefined)` | - | 清空动作产出的颜色空值。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderRead` | `(value: string \| null \| undefined, text: string) => ReactNode` | 自定义阅读态（`readPretty`）展示内容。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string \| null \| undefined) => void` | 颜色更新或延迟草稿确认后触发，接收最新发布值。 |
| `onChange` | `(value: string \| null \| undefined) => void` | 与 `onValueChange` 同步触发，接收最新发布值。 |
| `onOpenChange` | `(open: boolean) => void` | 取色浮层或延迟编辑器展开状态变化时触发。 |

### 实例引用

`ref`（类型 `ColorInstance`，同 `ColorPickerInstance`）根据当前呈现方式指向内置颜色触发按钮或取色编辑面板根元素。
