## Tag API

从 `@cedar-design/ui-react/tag` 导入 `Tag`、`TagProps`、`TagInstance`、`TagColor`、`TagVariant`，从 `@cedar-design/ui-react/tag/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 标签尺寸。 |
| `status` | `'default' \| 'primary' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 语义状态色；未指定 `color` 时生效。 |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'tonal'` | 标签表面外观变体（`default` 为实心填充，`tonal` 为柔和半透明底）。 |
| `color` | `TagColor \| string` | `-` | 预设调色板名称（如 `'red'`、`'orangered'`、`'orange'`、`'gold'`、`'lime'`、`'green'`、`'cyan'`、`'blue'`、`'brand'`、`'purple'`、`'pinkpurple'`、`'magenta'`、`'gray'`）或任意自定义 CSS 颜色值。 |
| `textColor` | `string` | `-` | 自定义标签文字颜色。 |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | 标签圆角形态。 |
| `nowrap` | `boolean` | `false` | 是否禁止标签文本换行并启用单行截断包裹。 |
| `checkable` | `boolean` | `false` | 是否启用可选中交互（启用后根节点具备 `role="checkbox"` 与键盘 `Enter` / 空格切换能力）。 |
| `value` | `boolean` | `-` | `checkable` 开启时的受控选中状态。 |
| `defaultValue` | `boolean` | `true` | `checkable` 开启时的非受控初始选中状态。 |
| `closable` | `boolean` | `false` | 是否渲染独立的关闭按钮控件。 |
| `show` | `boolean` | `-` | 标签可见性的受控状态。 |
| `defaultShow` | `boolean` | `true` | 标签可见性的非受控初始状态。 |
| `closeButtonAriaLabel` | `string` | `-` | 关闭按钮的无障碍名称；未设置时使用当前语言环境的默认“关闭”文案。 |
| `loading` | `boolean` | `false` | 标记操作正在进行；加载期间禁用选中切换并移除关闭控件。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 标签主体文本或自定义内容。 |
| `icon` | `ReactNode` | 前置图标节点。 |
| `closeIcon` | `ReactNode` | 自定义关闭按钮图标节点。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(checked: boolean) => void` | 可选中标签切换状态时首先触发，报告提议的选中布尔值。 |
| `onChange` | `(checked: boolean) => void` | 在 `onValueChange` 之后触发，报告提议的选中布尔值。 |
| `onCheck` | `(checked: boolean, event: MouseEvent<HTMLSpanElement>) => void` | 在 `onChange` 之后触发，同时接收提议的选中布尔值与触发点击事件。 |
| `onShowChange` | `(visible: boolean) => void` | 激活关闭控件时触发，请求将可见状态设为 `false`。 |
| `onClose` | `(event: MouseEvent<HTMLSpanElement>) => void` | 激活关闭控件时在 `onShowChange` 之后触发，接收关闭控件的点击事件。 |

### 实例引用

`ref`（类型 `TagInstance`，即 `HTMLSpanElement`）指向标签根层 `<span>` DOM 元素。
