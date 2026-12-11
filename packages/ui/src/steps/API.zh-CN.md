## 步骤条 API

从 `@cedar-design/ui-react/steps` 导入 `Steps` 和 `Step`（亦可通过 `Steps.Step` 访问），从 `@cedar-design/ui-react/steps/style` 导入样式。

### Steps 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `modelValue` | `number` | - | 受控的当前步骤序号，从 `1` 开始计数。 |
| `defaultValue` | `number` | `1` | 非受控模式下的初始步骤序号，从 `1` 开始计数。 |
| `changeable` | `boolean` | `false` | 是否开启点击与键盘交互切换步骤。开启后，方向键在未禁用的步骤间移动焦点，`Home` 和 `End` 分别定位首尾可用步骤，`Enter` 或空格键选择当前聚焦的步骤。 |
| `type` | `'default' \| 'arrow' \| 'dot' \| 'navigation'` | `'default'` | 步骤条视觉类型。其中 `'arrow'` 与 `'navigation'` 始终保持横向布局。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 步骤条排列方向（`'arrow'` 与 `'navigation'` 类型下忽略 `'vertical'`，保持横向）。 |
| `contentPlacement` | `'right' \| 'bottom'` | `'right'` | 步骤标题与描述相对于步骤节点的位置。 |
| `size` | `'sm' \| 'md'` | `'md'` | 步骤条尺寸。 |
| `status` | `'wait' \| 'process' \| 'finish' \| 'error'` | `'process'` | 当前活动步骤的状态；前后步骤未单独覆盖时自动推导为 `'finish'` 或 `'wait'`。 |
| `showLine` | `boolean` | `true` | 是否显示步骤之间的连接线。 |

### Steps 渲染属性

下列图标插槽若传入渲染函数，会接收 `StepScope` 参数：`{ index: number; status: StepStatus; active: boolean; disabled: boolean }`。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `finishIcon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 自定义处于 `'finish'` 状态步骤的默认完成图标。 |
| `errorIcon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 自定义处于 `'error'` 状态步骤的默认错误图标。 |
| `children` | `ReactNode` | 声明 `Steps.Step`（或 `Step`）子项列表，支持自动展开 `Fragment`。 |

### Steps 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(current: number) => void` | 用户通过点击或键盘激活新步骤时触发，接收新的步骤序号（从 `1` 开始）。 |
| `onChange` | `(current: number, previous: number, event: Event) => void` | 步骤切换时在 `onValueChange` 之后触发，依次接收新步骤序号、上一步骤序号和原生事件。 |

### Steps 实例引用

`ref`（类型为 `StepsInstance`）指向步骤条根容器 `HTMLDivElement` 元素。

### Steps.Step 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `'wait' \| 'process' \| 'finish' \| 'error'` | - | 单独覆盖当前步骤项的状态；省略时根据 `Steps` 的当前序号和 `status` 自动推导。 |
| `disabled` | `boolean` | `false` | 禁用该步骤项的选择与键盘焦点停靠。 |

### Steps.Step 渲染属性

所有 `Steps.Step` 渲染属性均支持传入静态 `ReactNode` 或接收 `StepScope`（`{ index: number; status: StepStatus; active: boolean; disabled: boolean }`）的渲染函数。

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `title` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤标题内容，优先级高于 `children`。 |
| `description` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 步骤辅助描述内容。 |
| `icon` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 自定义步骤图标内容（`'arrow'` 与 `'dot'` 类型下默认不渲染图标区）。 |
| `node` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 完全替换步骤指示节点内容（`'arrow'` 类型下不渲染节点区）。 |
| `children` | `ReactNode \| ((scope: StepScope) => ReactNode)` | 未提供 `title` 时作为步骤标题渲染的内容。 |

### Steps.Step 实例引用

`ref`（类型为 `StepInstance` / `StepsStepInstance`）指向单个步骤项根容器 `HTMLDivElement` 元素。
