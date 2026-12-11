## 警告提示 API

从 `@cedar-design/ui-react/alert` 导入 `Alert`、`AlertProps`、`AlertInstance`、`AlertStatus` 和 `AlertVariant`，从 `@cedar-design/ui-react/alert/style` 导入样式。

### Alert 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `'info' \| 'success' \| 'warning' \| 'danger' \| 'default'` | `'info'` | 提示语义状态色。 |
| `variant` | `'standard' \| 'default' \| 'text' \| 'outline' \| 'tonal'` | `'standard'` | 提示框视觉变体。 |
| `message` | `string` | - | 纯文本提示内容；同时传入 `children` 时优先渲染 `children`。 |
| `showIcon` | `boolean` | `true` | 是否显示状态图标。 |
| `closable` | `boolean` | `false` | 是否启用关闭控件；关闭控件支持 `Enter` 与空格键操作。 |
| `banner` | `boolean` | `false` | 是否启用顶部公告横幅布局。 |
| `center` | `boolean` | `false` | 是否将内容居中对齐。 |
| `color` | `string` | - | 自定义提示框背景色。 |
| `elevation` | `boolean \| number` | `false` | 阴影投影层级；设为 `true` 时使用默认投影层级，也可指定具体数值，设为 `false` 时不显示投影。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode` | 提示标题内容。 |
| `children` | `ReactNode` | 自定义提示正文内容，优先级高于 `message`。 |
| `icon` | `ReactNode` | 自定义状态图标（在 `showIcon` 为 `true` 时替换内置状态图标）。 |
| `action` | `ReactNode` | 右侧自定义操作区域内容。 |
| `closeIcon` | `ReactNode` | 自定义关闭按钮图标（在 `closable` 为 `true` 时生效）。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClose` | `(event: MouseEvent<HTMLDivElement>) => void` | 关闭动作开始时调用一次。 |
| `onClosed` | `() => void` | 离场动画完成并移除提示节点后调用；无过渡动画时直接完成离场。关闭卸载后如需再次展示，请重新挂载新的 `Alert`。 |

### 实例引用

`ref`（类型 `AlertInstance`，即 `HTMLDivElement`）在 `Alert` 挂载期间指向其根 `div` 元素。
