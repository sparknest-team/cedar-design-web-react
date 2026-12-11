## FieldDecorator API

从 `@cedar-design/ui-react/field-decorator` 导入 `FieldDecorator`、`FieldDecoratorProps` 和 `FieldDecoratorInstance`，从 `@cedar-design/ui-react/field-decorator/style` 导入样式。`FieldDecorator` 为子控件提供边框、浮动标签、加载提示及前后装饰，当前字段状态由内部控件或外层表单传入。

组合控件可自行维护可访问名称；例如 `Date` 将浮动提示作为视觉提示，由内部输入控件承载原生名称和说明。通用样式可通过 `--c-field-*` CSS 变量定制，输入光标样式请直接设置在实际原生输入控件上。

### FieldDecorator 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `tag` | `'div' \| 'span'` | `'div'` | 外层包裹容器渲染的 HTML 标签名。 |
| `title` | `string` | - | 外层容器的原生悬停提示（`title` 属性）。 |
| `id` | `string` | - | 字段关联 ID；将相同 `id` 传给内部原生子控件，可使可见浮动标签与该子控件关联。 |
| `placeholder` | `string` | - | 启用 `hint` 时渲染为浮动标签文本。 |
| `hint` | `boolean` | `false` | 是否启用浮动标签呈现。 |
| `hintCenter` | `boolean` | `true` | 未上浮时标签是否垂直居中；多行输入布局请设为 `false`。 |
| `value` | `unknown` | - | 当前字段值，用于在有值时使浮动标签上浮并控制清空按钮显隐。数字 `0` 和布尔 `false` 视为有值；空数组 `[]`、空字符串 `""`、`null` 和 `undefined` 视为无值。 |
| `focused` | `boolean` | `false` | 内部控件是否处于聚焦状态（聚焦时浮动标签上浮并展示聚焦边框/边线）。 |
| `composing` | `boolean` | `false` | 内部控件是否正在进行输入法组合输入（组字期间浮动标签同样上浮）。 |
| `disabled` | `boolean` | `false` | 是否应用禁用外观；原生禁用状态与无障碍说明需同步设置在实际控件上。 |
| `readOnly` | `boolean` | `false` | 是否应用只读外观；原生只读属性需设置在实际控件上。 |
| `error` | `boolean` | `false` | 是否应用错误状态边框与色彩外观。 |
| `size` | `'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | 字段外壳尺寸。 |
| `variant` | `'outline' \| 'filled' \| 'standard'` | `'outline'` | 字段外壳视觉变体。 |
| `line` | `boolean` | `true` | 是否显示边框或底部聚焦线；设为 `false` 可隐藏线条。 |
| `clearable` | `boolean` | `false` | 当字段可编辑（非禁用且非只读）且有值时，是否显示清空按钮。 |
| `loading` | `boolean` | `false` | 设置外壳的忙碌加载反馈；内部控件是否禁用仍独立控制。 |
| `loadingMode` | `'default' \| 'line'` | `'default'` | 加载指示模式：`'default'` 显示可自定义图标的行内指示器，`'line'` 在控件底部显示进度线。 |
| `textColor` | `string` | - | 自定义外壳文字颜色。 |
| `focusColor` | `string` | - | 自定义聚焦态边框或底线颜色。 |
| `blurColor` | `string` | - | 自定义未聚焦态边框或底线颜色。 |
| `cursor` | `CSSProperties['cursor']` | - | 未禁用状态下外壳的鼠标指针样式。 |

### 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 包裹在装饰外壳内的实际原生或自定义输入控件。 |
| `prefix` | `ReactNode` | 控件前部装饰节点。 |
| `suffix` | `ReactNode` | 控件后部装饰节点。 |
| `loadingIcon` | `ReactNode` | `loadingMode="default"` 时的自定义加载图标节点。 |
| `renderClearIcon` | `(scope: ClearIconScope) => ReactNode` | 自定义清空按钮渲染函数；在自定义按钮上展开 `scope.buttonProps` 可完整保留无障碍名称、焦点及点击清空行为。 |

### 事件回调

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onClear` | `(event: MouseEvent<HTMLElement>) => void` | 点击清空按钮时触发，请求调用方清空字段值。 |

### 实例引用

`ref`（类型 `FieldDecoratorInstance`，即 `HTMLElement`）指向外层包裹 `div` 或 `span` 元素。
