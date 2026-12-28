## API

从 `@cedar-design/ui-react/typography` 导入 `Typography` 及具名导出的子组件 `TypographyTitle`（`Typography.Title`）、`TypographyText`（`Typography.Text`）、`TypographyParagraph`（`Typography.Paragraph`）与类型 `TypographyEllipsisConfig`，从 `@cedar-design/ui-react/typography/style` 导入样式。

`Typography` 用于文章容器（`<article>`），`Typography.Title` 用于标题（`<h1>`–`<h6>`），`Typography.Text` 用于行内或块级省略文字，`Typography.Paragraph` 用于段落或引用块。所有组件均支持透传原生 `HTMLAttributes<HTMLElement>` 属性。

### Typography Slots

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 文章容器内部内容。 |

适用于 `Typography.Title`、`Typography.Text` 与 `Typography.Paragraph`：

| 属性 | 参数 / 类型 | 说明 |
| --- | --- | --- |
| `children` | `ReactNode` | 文本主体内容。 |
| `renderExpandNode` | `(scope: { expanded: boolean }) => ReactNode` | 自定义省略截断时展开/收起按钮的内容，接收当前 `expanded` 状态。 |
| `renderCopyIcon` | `(scope: { copied: boolean }) => ReactNode` | 自定义复制操作按钮的图标，接收 `copied` 状态。 |
| `renderCopyTooltip` | `(scope: { copied: boolean }) => ReactNode` | 自定义复制操作按钮的提示内容，接收 `copied` 状态。 |

### Typography Methods

`Typography` 的 `ref`（`TypographyInstance`）指向文章根元素 `HTMLElement`（`<article>`）。

### TypographyTitle Props

继承下方 `Typography 通用文本属性`、`Typography 通用渲染属性` 与 `Typography 事件回调`，并额外支持以下属性：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `heading` | 标题级别，对应渲染 `<h1>` 至 `<h6>`（`TypographyHeadingLevel`）。 | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` |

### TypographyTitle Methods

`Typography.Title` 的 `ref`（`TypographyTitleInstance`）指向标题元素 `HTMLHeadingElement`。

### TypographyParagraph Props

继承下方 `Typography 通用文本属性`、`Typography 通用渲染属性` 与 `Typography 事件回调`，并额外支持以下属性：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `blockquote` | 是否使用 `<blockquote>` 元素渲染引用段落。 | `boolean` | `false` |
| `spacing` | 段落间距模式（`TypographyParagraphSpacing`）。 | `'default' \| 'close'` | `'default'` |

### TypographyParagraph Methods

`Typography.Paragraph` 的 `ref`（`TypographyParagraphInstance`）默认指向 `HTMLDivElement`，开启 `blockquote` 时指向 `HTMLQuoteElement`。

### TypographyText Methods

`Typography.Text` 完整支持下方 `Typography 通用文本属性`、`Typography 通用渲染属性` 与 `Typography 事件回调`。其 `ref`（`TypographyTextInstance`）默认指向 `HTMLSpanElement`，启用 `ellipsis` 时指向 `HTMLDivElement`。

### Typography Props

以下属性适用于 `Typography.Title`、`Typography.Text` 与 `Typography.Paragraph`：

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `status` | 文本语义状态颜色（`SemanticStatus`）。 | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `-` |
| `disabled` | 禁用状态；启用禁用文字样式并阻止编辑、复制和展开等交互操作。 | `boolean` | `false` |
| `bold` | 是否加粗显示（包裹 `<b>`）。 | `boolean` | `false` |
| `underline` | 是否添加下划线装饰（包裹 `<u>`）。 | `boolean` | `false` |
| `delete` | 是否添加删除线装饰（包裹 `<del>`）。 | `boolean` | `false` |
| `code` | 是否以行内代码样式显示（包裹 `<code>`）。 | `boolean` | `false` |
| `mark` | 是否添加高亮标记（包裹 `<mark>`），可传入 `{ color }` 自定义高亮背景颜色。 | `boolean \| { color: string }` | `false` |
| `ellipsis` | 启用省略截断，或传入 `TypographyEllipsisConfig` 配置行数、后缀、省略标记、CSS 模式、展开与提示（详见下方 `TypographyEllipsisConfig 属性`）。 | `boolean \| TypographyEllipsisConfig` | `false` |
| `editable` | 是否启用行内编辑操作。 | `boolean` | `false` |
| `editing` | 受控的编辑状态。 | `boolean` | `-` |
| `defaultEditing` | 非受控模式下的初始编辑状态。 | `boolean` | `false` |
| `editText` | 自定义编辑态输入框中的文案；省略时读取当前文本节点的渲染文字。 | `string` | `-` |
| `editTooltipProps` | 自定义编辑按钮 `Tooltip` 的配置属性。 | `Omit<TooltipProps, 'children'>` | `-` |
| `copyable` | 是否启用复制操作按钮。 | `boolean` | `false` |
| `copyText` | 覆盖点击复制时写入剪贴板的文本；省略时复制当前元素文本。 | `string` | `-` |
| `copyDelay` | 复制成功反馈状态的持续时长（毫秒，有效范围 `0` 至 `2147483647`）。 | `number` | `3000` |
| `copyTooltipProps` | 自定义复制按钮 `Tooltip` 的配置属性。 | `Omit<TooltipProps, 'children'>` | `-` |

### Typography Events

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

### TypographyEllipsisConfig Props

| 属性 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| `rows` | 最大展示行数（大于 `0` 的安全整数）。 | `number` | `1` |
| `expandable` | 是否显示展开/收起按钮（仅在 `css` 为 `false` 的测量截断模式下生效）。 | `boolean` | `false` |
| `ellipsisStr` | 测量截断模式下追加在截断文本后的省略标记。 | `string` | `'...'` |
| `suffix` | 非 `css` 模式下固定附加在文本末尾的后缀字符串。 | `string` | `''` |
| `css` | 是否改用 CSS `-webkit-line-clamp` 模式进行省略。 | `boolean` | `false` |
| `showTooltip` | 文本被截断时是否通过 `Tooltip` 或 `Popover` 展示完整文本；未开启时默认在根元素添加原生 `title` 属性。 | `boolean \| { type: 'tooltip'; props?: Omit<TooltipProps, 'children' \| 'reference'> } \| { type: 'popover'; props?: Omit<PopoverProps, 'children' \| 'reference'> }` | `false` |

## Types

```ts
import {
  TypographyText,
  TypographyTitle,
  TypographyParagraph,
  Typography,
  typographyEmits,
  type TypographyBaseProps,
  type TypographyContentSlots,
  type TypographyEllipsisConfig,
  type TypographyEmits,
  type TypographyHeadingLevel,
  type TypographyInstance,
  type TypographyParagraphInstance,
  type TypographyParagraphProps,
  type TypographyParagraphSpacing,
  type TypographyProps,
  type TypographySlots,
  type TypographyTextInstance,
  type TypographyTextProps,
  type TypographyTitleInstance,
  type TypographyTitleProps,
} from '@cedar-design/ui-react'
```

```ts
export type TypographyHeadingLevel = 1 | 2 | 3 | 4 | 5 | 6
export type TypographyParagraphSpacing = "default" | "close"
export type TypographyTextProps = TypographyBaseProps
export type TypographyInstance = HTMLElement
export type TypographyTextInstance = HTMLSpanElement | HTMLDivElement
export type TypographyTitleInstance = HTMLHeadingElement
export type TypographyParagraphInstance = HTMLDivElement | HTMLQuoteElement
```

## CSS Variables

<!-- component-css-variables:start -->

通过以下变量定制组件外观。默认值随表中注明的主题或选择器条件变化；变量仅在对应的尺寸、变体和交互状态下生效。

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| 变量 | 默认值／条件 | 影响的样式 |
| --- | --- | --- |
| `--c-typography-blockquote-background-color` | `var(--c-sys-color-surface-default)` | `background-color` |
| `--c-typography-blockquote-border-left-color` | `var(--c-color-neutral-6)` | `border-inline-start` |
| `--c-typography-blockquote-border-width` | `var(--c-border-width-2)` | `border-inline-start` |
| `--c-typography-blockquote-padding-left` | `var(--c-sys-space-4)` | `padding-inline-start` |
| `--c-typography-code-background-color` | `var(--c-color-neutral-2)` | `background-color` |
| `--c-typography-code-border-color` | `var(--c-color-neutral-3)` | `border` |
| `--c-typography-code-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-typography-code-text-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-typography-edit-border-width` | `var(--c-sys-border-width)` | `inset-inline-start`, `margin-bottom`, `margin-inline-end`, `margin-top` |
| `--c-typography-edit-padding-horizontal` | `var(--c-sys-space-5)` | `inset-inline-start`, `margin-inline-end` |
| `--c-typography-edit-padding-vertical` | `var(--c-sys-space-2)` | `margin-bottom`, `margin-top` |
| `--c-typography-expand-margin-horizontal` | `var(--c-sys-space-2)` | `margin` |
| `--c-typography-expand-text-color` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-typography-expand-text-color-hover` | `var(--c-primary-5)` | `color` |
| `--c-typography-font-size-h1` | `var(--c-font-size-display-1)` | `font-size` |
| `--c-typography-font-size-h2` | `var(--c-size-8)` | `font-size` |
| `--c-typography-font-size-h3` | `var(--c-size-7)` | `font-size` |
| `--c-typography-font-size-h4` | `var(--c-font-size-title-3)` | `font-size` |
| `--c-typography-font-size-h5` | `var(--c-font-size-title-2)` | `font-size` |
| `--c-typography-font-size-h6` | `var(--c-font-size-title-1)` | `font-size` |
| `--c-typography-heading-font-weight` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-typography-heading-margin-bottom` | `0` | `margin-bottom` |
| `--c-typography-heading-margin-top` | `0` | `margin-top` |
| `--c-typography-icon-copy-background-color` | `transparent` | `background-color` |
| `--c-typography-icon-copy-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-typography-icon-copy-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-typography-icon-copy-color-copied` | `var(--c-sys-color-content-success)` | `color` |
| `--c-typography-icon-copy-color-hover` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-typography-icon-edit-background-color` | `transparent` | `background-color` |
| `--c-typography-icon-edit-background-color-hover` | `var(--c-sys-color-fill-subtle)` | `background-color` |
| `--c-typography-icon-edit-color` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-typography-icon-edit-color-hover` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-typography-list-item-margin-left` | `var(--c-sys-space-7)` | `margin-inline-start` |
| `--c-typography-operation-border-radius` | `var(--c-sys-radius-sm)` | `border-radius` |
| `--c-typography-operation-margin-left` | `var(--c-sys-space-1)` | `margin-inline-start` |
| `--c-typography-operation-padding` | `var(--c-sys-space-1)` | `padding` |
| `--c-typography-paragraph-line-height` | `var(--c-line-height)` | `line-height` |
| `--c-typography-paragraph-line-height-close` | `1.3` | `line-height` |
| `--c-typography-text-background-color-mark` | `var(--c-yellow-4)` | `background-color` |
| `--c-typography-text-color` | `var(--c-sys-color-content-primary)` | `color` |
| `--c-typography-text-color-disabled` | `var(--c-sys-color-content-decorative)` | `color` |
| `--c-typography-text-color-error` | `var(--c-sys-color-content-danger)` | `color` |
| `--c-typography-text-color-info` | `var(--c-sys-color-content-info)` | `color` |
| `--c-typography-text-color-primary` | `var(--c-sys-color-content-brand)` | `color` |
| `--c-typography-text-color-secondary` | `var(--c-sys-color-content-secondary)` | `color` |
| `--c-typography-text-color-success` | `var(--c-sys-color-content-success)` | `color` |
| `--c-typography-text-color-tertiary` | `var(--c-sys-color-content-tertiary)` | `color` |
| `--c-typography-text-color-warning` | `var(--c-sys-color-content-warning)` | `color` |
| `--c-typography-text-font-weight-bold` | `var(--c-sys-font-weight-medium)` | `font-weight` |
| `--c-typography-text-margin-code-horizontal` | `var(--c-sys-space-1)` | `margin` |
| `--c-typography-text-padding-code-horizontal` | `var(--c-sys-space-4)` | `padding` |
| `--c-typography-text-padding-code-vertical` | `var(--c-sys-space-1)` | `padding` |

</div>

将覆盖设置在组件实际根节点或弹层真实挂载祖先上。例如给该元素添加下列 class，再按需替换变量值：

```css
.component-theme {
  --c-typography-blockquote-border-left-color: var(--c-color-neutral-6);
}
```

显式行内样式及直接写入同一 CSS 属性的 Props 优先于样式表默认值。通过 Portal 挂载到外部容器后，普通 CSS 变量按实际 DOM 挂载位置继承；使用 ThemeProvider 时，请遵循其局部主题与弹层配置规则。局部定制请直接覆盖组件变量；仅修改后代的 system 变量不会重新计算从根继承的组件别名。内部变量不属于公共 API。

<!-- component-css-variables:end -->
