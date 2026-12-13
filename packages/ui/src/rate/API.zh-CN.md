## Rate API

从 `@cedar-design/ui-react/rate` 导入 `Rate`、`RateProps` 和 `RateInstance`。样式入口为 `@cedar-design/ui-react/rate/style`。

### 属性

连续操作时，非受控模式沿用即时更新的本地评分，受控模式使用父组件已接受的评分。键盘聚焦时可通过方向键、`Home` 和 `End` 按步长调整分值（左右键遵循阅读方向）。在延迟编辑模式下，弹层编辑确认后才发布正式值；取消弹层后，已排队的点击和按键会被丢弃。

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `number \| null` | `undefined` | 受控评分值 |
| `defaultValue` | `number` | `0` | 非受控初始评分值 |
| `count` | `number \| string` | `5` | 图标数量（有效范围 `(0, 1000]` 并向下取整，超出范围时回退为 `5`；开启 `grading` 时固定为 `5`） |
| `allowHalf` | `boolean` | `false` | 是否允许半分选择（步长为 `0.5`） |
| `grading` | `boolean` | `false` | 是否开启分级表情模式；分级模式固定使用五档 |
| `clearable` | `boolean` | `false` | 重复选择同一分值时是否清空，同时控制延迟编辑弹层中的清空按钮 |
| `emptyValue` | `(number \| null) \| (() => number \| null)` | `undefined` | 清空时写入的分值（直排模式省略时为 `0`，延迟编辑弹层清空动作省略时回退为 `defaultValue`） |
| `disabled` | `boolean` | `undefined` | 是否禁用评分交互 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |
| `readOnly` | `boolean` | `undefined` | 是否只读 |
| `icon` | `string \| ComponentType` | `-` | 全量激活态图标（已注册图标名、内置符号名或组件） |
| `emptyIcon` | `string \| ComponentType` | `-` | 空态图标（已注册图标名、内置符号名或组件） |
| `halfIcon` | `string \| ComponentType` | `-` | 半分态图标（省略时回退使用 `icon` 或内置半星图形） |
| `color` | `string \| Record<string, string>` | `-` | 激活图标配色，支持单一颜色或按分值阈值映射的对象 |
| `disabledColor` | `string` | `-` | 禁用态图标颜色 |
| `emptyColor` | `string` | `-` | 空态图标颜色 |
| `size` | `number \| string` | `-` | 图标尺寸 |
| `gap` | `number \| string` | `-` | 图标之间的间距 |
| `ripple` | `boolean` | `true` | 交互时是否开启水波纹效果 |
| `ariaLabel` | `string` | `-` | 给评分控件（`role="slider"`）命名（也可透传原生 `aria-label`） |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 配置直接编辑或弹层草稿编辑模式 |
| `open` | `boolean` | `undefined` | 延迟编辑弹层的受控打开状态 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑弹层的非受控初始打开状态 |
| `popupContainer` | `string \| HTMLElement \| false` | `undefined` | 延迟编辑弹层的挂载位置（`false` 为原地挂载） |
| `beforeCommit` | `CommitGuard<number \| null>` | `-` | 在延迟编辑模式中确认前执行守卫；可返回布尔值、Promise 或调用 `done`，并通过 `context.signal` 处理取消 |
| `readPretty` | `boolean` | `undefined` | 是否启用只读阅读态展示 |
| `emptyText` | `string` | `'-'` | 阅读态下值为空时的展示文案 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 阅读态与表单判空值列表 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `character` | `(state: { index: number; value: number; active: boolean }) => ReactNode` | 非分级模式下按评分状态自定义每个位置的字符内容 |
| `renderRead` | `(value: number \| null, text: string) => ReactNode` | 定制阅读态（`readPretty`）展示内容 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: number \| null) => void` | 评分值更新回调，`onValueChange` 先于 `onChange` 触发 |
| `onChange` | `(value: number \| null) => void` | 评分变更回调 |
| `onHoverChange` | `(value: number \| null) => void` | 报告指针悬停预览分数（移出或锁定时报告 `0`） |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态变化回调 |

### 实例方法

通过 `ref`（类型 `RateInstance`）可调用以下方法：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `() => void` | 聚焦评分控件（延迟编辑模式下聚焦或展开编辑器） |
| `blur` | `() => void` | 使评分控件或延迟编辑器失焦 |
