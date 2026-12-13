## ColorPicker API

从 `@cedar-design/ui-react/color-picker` 导入 `ColorPicker`、`ColorPickerProps` 和 `ColorPickerInstance`。样式入口为 `@cedar-design/ui-react/color-picker/style`。

`id`、`className` 等原生属性默认应用于内联面板（`hideTrigger={true}`）或内置触发按钮（`hideTrigger={false}`）；当通过 `children` 传入自定义触发器时，这些属性会应用于弹层面板。需要关联表单标签时，请为自定义触发器单独设置自身的 `id`。

### ColorPicker 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `string` | - | 受控颜色值字符串。 |
| `defaultValue` | `string` | - | 非受控初始颜色值字符串。 |
| `format` | `'hex' \| 'rgb'` | `'hex'` | 颜色序列化输出格式（`hex` 或 `rgb`）。 |
| `showPreset` | `boolean` | `false` | 是否显示预设颜色色板。 |
| `presetColors` | `readonly string[]` | - | 自定义预设颜色列表，默认提供内置调色板。 |
| `showHistory` | `boolean` | `false` | 是否显示历史颜色色板。 |
| `historyColors` | `readonly string[]` | - | 历史颜色列表。 |
| `disabled` | `boolean` | `false` | 是否禁用取色面板与触发器；在表单内未指定时继承表单禁用状态。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `disabledAlpha` | `boolean` | `false` | 是否禁用透明（Alpha）通道滑块与透明度输出。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 内置触发按钮尺寸（`hideTrigger={false}` 时生效）。 |
| `variant` | `'filled' \| 'outline' \| 'standard'` | `'outline'` | 内置触发按钮表面变体；省略时继承 `InputGroup`，默认回退到 `'outline'`。 |
| `error` | `boolean` | - | 是否显式呈现错误状态；省略时继承表单校验状态。 |
| `showText` | `boolean` | `false` | 是否在内置触发按钮中显示当前格式化颜色文本。 |
| `hideTrigger` | `boolean` | `true` | 为 `true` 时直接渲染内联取色面板；设为 `false` 时渲染触发器加下拉弹层面板。 |
| `triggerProps` | `Omit<TriggerProps, 'children' \| 'content'>` | - | `hideTrigger={false}` 时透传给弹层 `Trigger` 的定位与打开状态配置。 |
| `aria-describedby` | `string` | - | 可访问描述元素 ID，会自动与可见表单错误提示合并。 |
| `id` | `string` | - | 控件元素 ID（自定义触发器模式下作用于弹层面板，除非与触发器自身 `id` 相同）。 |
| `className` | `string` | - | 附加在根面板或内置触发器上的类名。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactElement \| ((scope: { describedBy?: string }) => ReactElement)` | `hideTrigger={false}` 时的自定义触发元素；传入渲染函数时可接收合并后的 `describedBy` 并绑定到自定义触发元素上。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: string) => void` | 选色变更且格式化结果变化时触发，接收格式化后的颜色字符串。 |
| `onChange` | `(value: string) => void` | 与 `onValueChange` 同步触发，接收格式化后的颜色字符串。 |
| `onOpenChange` | `(open: boolean, value: string) => void` | `hideTrigger={false}` 时弹层打开状态变化时触发，接收新的可见状态及当前格式化颜色值。 |

### 实例引用

`ref`（类型 `ColorPickerInstance`，即 `HTMLDivElement | HTMLButtonElement`）指向内联取色面板根 `div` 或内置触发 `button` 元素。
