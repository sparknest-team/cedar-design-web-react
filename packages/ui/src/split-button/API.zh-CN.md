## 分裂按钮 API

从 `@cedar-design/ui-react/split-button` 导入 `SplitButton`、`SplitButtonProps` 和 `SplitButtonInstance`，从 `@cedar-design/ui-react/split-button/style` 导入样式。

### 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `buttonProps` | `ButtonProps` | - | 透传给左侧主操作按钮的独立 `Button` 属性。主按钮点击时会先触发 `buttonProps.onClick`，再触发顶层 `onClick`。 |
| `triggerButtonProps` | `ButtonProps` | - | 透传给右侧菜单触发按钮的独立 `Button` 属性（包括通过 `aria-label` 或 `aria-labelledby` 自定义触发按钮的无障碍名称，未设置时默认使用本地化的更多操作文案）。 |
| `disabled` | `boolean` | `false` | 同时禁用主操作按钮与菜单触发按钮。也可通过 `buttonProps.disabled` 或 `triggerButtonProps.disabled` 单独禁用其中一个按钮。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 按钮组尺寸；省略时继承 `ConfigProvider` 尺寸或使用 `'md'`。 |
| `variant` | `'default' \| 'standard' \| 'text' \| 'outline' \| 'tonal'` | `'outline'` | 按钮组外观变体。 |
| `shape` | `'default' \| 'rounded' \| 'pill'` | `'default'` | 分裂按钮组圆角形态。 |
| `status` | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `'default'` | 按钮组语义状态。 |
| `color` | `string` | - | 按钮组自定义主色。 |
| `textColor` | `string` | - | 按钮组自定义文字颜色。 |
| `elevation` | `boolean \| number` | `false` | 按钮组阴影海拔层级。 |
| `open` | `boolean` | - | 受控控制下拉菜单的展开状态。 |
| `defaultOpen` | `boolean` | `false` | 非受控模式下菜单的初始展开状态。 |
| `trigger` | `TriggerEvent \| readonly TriggerEvent[]` | `'click'` | 下拉菜单的触发方式（如 `'click'`、`'hover'`、`'focus'`、`'contextMenu'`、`'manual'`）。 |
| `hideOnSelect` | `boolean` | `true` | 选中菜单项后是否自动关闭下拉菜单。 |
| `placement` | `TriggerPlacement` | `'bottom'` | 下拉菜单相对于触发按钮的弹出方位。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 下拉弹层的挂载容器，传 `false` 时在原地渲染。 |
| `popupMaxHeight` | `boolean \| number` | `true` | 限制下拉菜单弹层的最大高度，可传布尔值或像素数值。 |
| `popupClass` | `string \| readonly unknown[] \| Record<string, unknown>` | - | 下拉菜单弹层容器的附加类名。 |
| `offsetX` | `number \| string` | `0` | 下拉菜单弹层水平方向偏移量。 |
| `offsetY` | `number \| string` | `0` | 下拉菜单弹层垂直方向偏移量。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 左侧主操作按钮的文案或内容。 |
| `content` | `ReactNode` | 下拉菜单内容，通常使用 `MenuOption` 声明次要操作项。 |
| `icon` | `ReactNode \| ((open: boolean) => ReactNode)` | 右侧菜单触发按钮的图标。支持静态节点，或接收当前菜单展开状态 `open` 的渲染函数。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClick` | `(event: React.MouseEvent<ButtonInstance>) => void` | 点击左侧主操作按钮时触发。 |
| `onSelect` | `(value: MenuValue, option: MenuOptionData, event: React.MouseEvent<HTMLElement>) => void` | 选择下拉菜单中的菜单项时触发，依次接收选中值、选项数据和点击事件。 |
| `onOpenChange` | `(open: boolean) => void` | 下拉菜单请求切换显隐状态时触发，接收目标可见状态。 |

### 实例方法

通过 `ref` 获取 `SplitButtonInstance` 命令式实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `open` | `() => void` | 命令式打开下拉菜单。即使预先保存了 `open` 方法引用，调用时也会检查菜单触发按钮当前的最新禁用状态。 |
| `close` | `() => void` | 命令式关闭下拉菜单。 |
| `resize` | `() => void` | 重新测量并更新下拉菜单弹层定位。 |
