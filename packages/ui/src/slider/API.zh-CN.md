## Slider API

从 `@cedar-design/ui-react/slider` 导入 `Slider`、`SliderProps` 和 `SliderInstance`。样式入口为 `@cedar-design/ui-react/slider/style`。

未传入 `disabled`、`readOnly`、`error` 或 `readPretty` 时，滑块继承表单里的对应状态。显式传入 `false` 可以覆盖该状态。

### 数值与范围

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `value` | `SliderModelValue` (`number \| [number, number] \| [] \| null`) | - | 受控的数值或范围模型。范围模式使用由下界和上界组成的二元数组。 |
| `defaultValue` | `SliderValue` (`number \| [number, number]`) | `0` | 非受控模式下的初始数值或范围数组。 |
| `min` | `number \| string` | `0` | 滑块最小值边界。 |
| `max` | `number \| string` | `100` | 滑块最大值边界。 |
| `step` | `number \| string` | `1` | 步进间隔，需为正数。 |
| `range` | `boolean` | `false` | 是否开启双滑块范围选择模式。范围模式的两个滑块不会交叉。 |
| `orientation` | `'horizontal' \| 'vertical'` | `'horizontal'` | 轨道方向，支持水平或垂直排列。 |
| `showTicks` | `boolean` | `false` | 是否在轨道上显示步进刻度点（步数达到 1000 及以上时自动隐藏刻度点）。 |
| `marks` | `Record<number, string>` | - | 自定义刻度标记映射，键为落在 `[min, max]` 范围内的数值，值为标记文本。 |
| `showInput` | `boolean` | `false` | 是否显示用于直接输入并提交数值的数字输入框。 |
| `disabled` | `boolean` | - | 是否禁用滑块交互。原生 `fieldset` 禁用时，滑块退出 Tab 顺序，当前正在进行的拖动会以最后提出的值结束；首个 `legend` 内的控件遵循原生例外仍可操作。 |
| `readOnly` | `boolean` | - | 是否设为只读状态（保持可聚焦但阻止修改值）。 |
| `error` | `boolean` | - | 是否展示错误校验状态样式与无障碍标记。 |
| `status` | `SemanticStatus` | `undefined` | 语义色彩状态；未设置时继承 FormItem / Form，省略保持默认外观 |

### 提示、外观与无障碍

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `showTooltip` | `boolean \| 'always'` | `true` | 控制数值提示框显示策略：`true` 在悬停、聚焦或拖动时显示，`'always'` 始终显示，`false` 关闭提示。 |
| `formatTooltip` | `(value: number) => string \| number` | - | 格式化提示框展示文本及滑块 `aria-valuetext`。 |
| `activeColor` | `string` | - | 已选区间填充轨道的颜色。 |
| `trackColor` | `string` | - | 背景未选轨道的颜色。 |
| `thumbColor` | `string` | - | 滑块手柄的颜色。 |
| `labelColor` | `string` | - | 提示框背景颜色。 |
| `labelTextColor` | `string` | - | 提示框文字颜色。 |
| `trackHeight` | `number \| string` | - | 轨道厚度尺寸（正数像素值或 CSS 长度）。 |
| `thumbSize` | `number \| string` | - | 滑块手柄尺寸（正数像素值或 CSS 长度）。 |
| `ariaLabel` | `string \| [string, string]` | - | 滑块手柄的无障碍名称。范围模式下可传入二元字符串数组分别命名起止两个滑块。 |
| `aria-label` | `string` | - | 原生无障碍标签属性，未提供 `ariaLabel` 时用于命名滑块或只读/弹层触发器。 |
| `aria-describedby` | `string` | - | 关联外部无障碍描述元素的 ID 列表，会与表单字段描述及错误提示合并。 |

### 延迟编辑与只读展示

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `editMode` | `'direct' \| 'click' \| 'dblclick'` | `'direct'` | 编辑模式。`'direct'` 直接在轨道上操作；`'click'` 或 `'dblclick'` 启用弹层草稿延迟编辑，确认后才发布正式值。弹层打开后，连续操作会逐次基于最新草稿更新；取消会结束正在拖动的手柄，并丢弃已排队的指针移动、步进和数字输入。 |
| `open` | `boolean` | - | 延迟编辑模式下受控控制弹层打开状态。 |
| `defaultOpen` | `boolean` | `false` | 延迟编辑模式下弹层的初始打开状态。 |
| `openTriggerTarget` | `'field' \| 'icon'` | `'field'` | 延迟编辑模式下触发打开弹层的目标区域。 |
| `placeholder` | `string` | - | 延迟编辑触发器的占位提示文案。 |
| `popupContainer` | `string \| HTMLElement \| false` | - | 延迟编辑弹层的挂载容器，传 `false` 时原地挂载。 |
| `beforeCommit` | `(payload: { value: SliderModelValue; previousValue: SliderModelValue }, done: (allowed?: boolean) => void, context: { signal: AbortSignal; event?: Event }) => void \| boolean \| Promise<void \| boolean>` | - | 延迟编辑确认前的提交守卫。可返回布尔值、Promise，或调用 `done` 回调，并通过 `context.signal` 响应取消。 |
| `readPretty` | `boolean` | - | 是否渲染为纯阅读态展示文本。 |
| `emptyText` | `string` | `'-'` | 阅读态或延迟编辑触发器在值为空时的占位展示文案。 |
| `emptyValues` | `readonly unknown[]` | `[null, undefined, '']` | 判定当前值视为空值的取值列表（空数组 `[]` 也始终视为空）。 |
| `clearable` | `boolean` | `false` | 延迟编辑弹层是否显示清空操作。 |
| `emptyValue` | `SliderModelValue \| (() => SliderModelValue)` | - | 延迟编辑弹层执行清空操作时写入的值或取值函数。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `renderButton` | `(scope: { currentValue: number; index: number }) => ReactNode` | 自定义滑块手柄内部内容，接收当前手柄数值 `currentValue` 与滑块索引 `index`。 |
| `renderRead` | `(value: SliderModelValue, text: string) => ReactNode` | 自定义 `readPretty` 阅读态展示内容，接收当前模型值与默认格式化文本。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onValueChange` | `(value: SliderModelValue) => void` | 模型值变更时触发，接收新的数值或范围值。 |
| `onChange` | `(value: SliderModelValue) => void` | 模型值变更时在 `onValueChange` 之后触发，接收新的数值或范围值。 |
| `onStart` | `() => void` | 指针拖动、轨道点击、键盘步进或数字输入框提交交互开始时触发。 |
| `onEnd` | `(value: SliderValue) => void` | 单次滑块交互结束时触发，接收该次交互最后提出的值（包括因 `fieldset` 禁用而提前结束拖动时的最后提议值）。 |
| `onOpenChange` | `(open: boolean) => void` | 延迟编辑弹层打开状态变化时触发。 |

### 实例方法

通过 `ref` 获取 `SliderInstance` 命令式实例：

| 方法 | 参数 / 返回值 | 说明 |
| --- | --- | --- |
| `focus` | `(index?: number) => void` | 聚焦指定索引的滑块手柄，`index` 从 `0` 开始，默认为 `0`（延迟编辑模式下会先请求打开弹层再聚焦对应滑块）。 |
| `blur` | `() => void` | 移除当前滑块或延迟编辑器的焦点。 |
