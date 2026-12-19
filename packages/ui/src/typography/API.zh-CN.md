## 排版 API

从 `@cedar-design/ui-react/typography` 导入 `Typography` 及具名导出的子组件 `TypographyTitle`（`Typography.Title`）、`TypographyText`（`Typography.Text`）、`TypographyParagraph`（`Typography.Paragraph`）与类型 `TypographyEllipsisConfig`，从 `@cedar-design/ui-react/typography/style` 导入样式。

`Typography` 用于文章容器（`<article>`），`Typography.Title` 用于标题（`<h1>`–`<h6>`），`Typography.Text` 用于行内或块级省略文字，`Typography.Paragraph` 用于段落或引用块。所有组件均支持透传原生 `HTMLAttributes<HTMLElement>` 属性。

### Typography 渲染属性

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 文章容器内部内容。 |

### Typography 实例引用

`Typography` 的 `ref`（`TypographyInstance`）指向文章根元素 `HTMLElement`（`<article>`）。

### Typography.Title 属性

继承下方 `Typography 通用文本属性`、`Typography 通用渲染属性` 与 `Typography 事件回调`，并额外支持以下属性：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `heading` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` | 标题级别，对应渲染 `<h1>` 至 `<h6>`（`TypographyHeadingLevel`）。 |

### Typography.Title 实例引用

`Typography.Title` 的 `ref`（`TypographyTitleInstance`）指向标题元素 `HTMLHeadingElement`。

### Typography.Paragraph 属性

继承下方 `Typography 通用文本属性`、`Typography 通用渲染属性` 与 `Typography 事件回调`，并额外支持以下属性：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `blockquote` | `boolean` | `false` | 是否使用 `<blockquote>` 元素渲染引用段落。 |
| `spacing` | `'default' \| 'close'` | `'default'` | 段落间距模式（`TypographyParagraphSpacing`）。 |

### Typography.Paragraph 实例引用

`Typography.Paragraph` 的 `ref`（`TypographyParagraphInstance`）默认指向 `HTMLDivElement`，开启 `blockquote` 时指向 `HTMLQuoteElement`。

### Typography.Text 实例引用

`Typography.Text` 完整支持下方 `Typography 通用文本属性`、`Typography 通用渲染属性` 与 `Typography 事件回调`。其 `ref`（`TypographyTextInstance`）默认指向 `HTMLSpanElement`，启用 `ellipsis` 时指向 `HTMLDivElement`。

### Typography 通用文本属性

以下属性适用于 `Typography.Title`、`Typography.Text` 与 `Typography.Paragraph`：

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `status` | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `-` | 文本语义状态颜色（`SemanticStatus`）。 |
| `disabled` | `boolean` | `false` | 禁用状态；启用禁用文字样式并阻止编辑、复制和展开等交互操作。 |
| `bold` | `boolean` | `false` | 是否加粗显示（包裹 `<b>`）。 |
| `underline` | `boolean` | `false` | 是否添加下划线装饰（包裹 `<u>`）。 |
| `delete` | `boolean` | `false` | 是否添加删除线装饰（包裹 `<del>`）。 |
| `code` | `boolean` | `false` | 是否以行内代码样式显示（包裹 `<code>`）。 |
| `mark` | `boolean \| { color: string }` | `false` | 是否添加高亮标记（包裹 `<mark>`），可传入 `{ color }` 自定义高亮背景颜色。 |
| `ellipsis` | `boolean \| TypographyEllipsisConfig` | `false` | 启用省略截断，或传入 `TypographyEllipsisConfig` 配置行数、后缀、省略标记、CSS 模式、展开与提示（详见下方 `TypographyEllipsisConfig 属性`）。 |
| `editable` | `boolean` | `false` | 是否启用行内编辑操作。 |
| `editing` | `boolean` | `-` | 受控的编辑状态。 |
| `defaultEditing` | `boolean` | `false` | 非受控模式下的初始编辑状态。 |
| `editText` | `string` | `-` | 自定义编辑态输入框中的文案；省略时读取当前文本节点的渲染文字。 |
| `editTooltipProps` | `Omit<TooltipProps, 'children'>` | `-` | 自定义编辑按钮 `Tooltip` 的配置属性。 |
| `copyable` | `boolean` | `false` | 是否启用复制操作按钮。 |
| `copyText` | `string` | `-` | 覆盖点击复制时写入剪贴板的文本；省略时复制当前元素文本。 |
| `copyDelay` | `number` | `3000` | 复制成功反馈状态的持续时长（毫秒，有效范围 `0` 至 `2147483647`）。 |
| `copyTooltipProps` | `Omit<TooltipProps, 'children'>` | `-` | 自定义复制按钮 `Tooltip` 的配置属性。 |

### Typography 通用渲染属性

适用于 `Typography.Title`、`Typography.Text` 与 `Typography.Paragraph`：

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 文本主体内容。 |
| `renderExpandNode` | `(scope: { expanded: boolean }) => ReactNode` | 自定义省略截断时展开/收起按钮的内容，接收当前 `expanded` 状态。 |
| `renderCopyIcon` | `(scope: { copied: boolean }) => ReactNode` | 自定义复制操作按钮的图标，接收 `copied` 状态。 |
| `renderCopyTooltip` | `(scope: { copied: boolean }) => ReactNode` | 自定义复制操作按钮的提示内容，接收 `copied` 状态。 |

### Typography 事件回调

适用于 `Typography.Title`、`Typography.Text` 与 `Typography.Paragraph`：

| 事件 | 参数 | 说明 |
| --- | --- | --- |
| `onEllipsis` | `(clipped: boolean) => void` | 文本省略截断状态发生变化时触发。 |
| `onExpand` | `(expanded: boolean) => void` | 点击展开/收起控件切换展开状态时触发。 |
| `onEditingChange` | `(editing: boolean) => void` | 请求切换编辑会话状态时触发。 |
| `onEditStart` | `() => void` | 点击编辑按钮进入编辑会话时触发。 |
| `onEditEnd` | `() => void` | 编辑输入框失焦或按下 `Enter` 结束编辑会话时触发。 |
| `onEditTextChange` | `(text: string) => void` | 编辑输入框文字变化时触发。 |
| `onChange` | `(text: string) => void` | 编辑输入框文字变化时同步触发。 |
| `onCopy` | `(text: string) => void` | 成功复制文本到剪贴板后触发，接收已复制的文本。 |

### TypographyEllipsisConfig 属性

| 属性 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `rows` | `number` | `1` | 最大展示行数（大于 `0` 的安全整数）。 |
| `expandable` | `boolean` | `false` | 是否显示展开/收起按钮（仅在 `css` 为 `false` 的测量截断模式下生效）。 |
| `ellipsisStr` | `string` | `'...'` | 测量截断模式下追加在截断文本后的省略标记。 |
| `suffix` | `string` | `''` | 非 `css` 模式下固定附加在文本末尾的后缀字符串。 |
| `css` | `boolean` | `false` | 是否改用 CSS `-webkit-line-clamp` 模式进行省略。 |
| `showTooltip` | `boolean \| { type: 'tooltip'; props?: Omit<TooltipProps, 'children' \| 'reference'> } \| { type: 'popover'; props?: Omit<PopoverProps, 'children' \| 'reference'> }` | `false` | 文本被截断时是否通过 `Tooltip` 或 `Popover` 展示完整文本；未开启时默认在根元素添加原生 `title` 属性。 |
