## Typography API

Import `Typography`, its named subcomponents `TypographyTitle` (`Typography.Title`), `TypographyText` (`Typography.Text`), and `TypographyParagraph` (`Typography.Paragraph`), and `TypographyEllipsisConfig` from `@cedar-design/ui-react/typography`, and its stylesheet from `@cedar-design/ui-react/typography/style`.

Use `Typography` as an `<article>` container, `Typography.Title` for headings (`<h1>`–`<h6>`), `Typography.Text` for inline or truncated text, and `Typography.Paragraph` for grouped paragraph or blockquote content. All components accept native `HTMLAttributes<HTMLElement>` attributes.

### Typography Render Props

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Article body content. |

### Typography Ref

`Typography` forwards `ref` (`TypographyInstance`) to the root `HTMLElement` (`<article>`).

### Typography.Title Props

Inherits all props from `Typography Shared Text Props`, `Typography Shared Render Props`, and `Typography Event Callbacks` below, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `heading` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` | Heading level from `1` to `6`, rendering `<h1>` through `<h6>` (`TypographyHeadingLevel`). |

### Typography.Title Ref

`Typography.Title` forwards `ref` (`TypographyTitleInstance`) to the `HTMLHeadingElement`.

### Typography.Paragraph Props

Inherits all props from `Typography Shared Text Props`, `Typography Shared Render Props`, and `Typography Event Callbacks` below, plus:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `blockquote` | `boolean` | `false` | Render the paragraph as a `<blockquote>` element. |
| `spacing` | `'default' \| 'close'` | `'default'` | Paragraph line/block spacing mode (`TypographyParagraphSpacing`). |

### Typography.Paragraph Ref

`Typography.Paragraph` forwards `ref` (`TypographyParagraphInstance`) to `HTMLDivElement` by default, or `HTMLQuoteElement` when `blockquote` is enabled.

### Typography.Text Ref

`Typography.Text` supports all `Typography Shared Text Props`, `Typography Shared Render Props`, and `Typography Event Callbacks` below. Its `ref` (`TypographyTextInstance`) points to `HTMLSpanElement` by default, or `HTMLDivElement` when `ellipsis` is enabled.

### Typography Shared Text Props

The following props apply to `Typography.Title`, `Typography.Text`, and `Typography.Paragraph`:

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `status` | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `-` | Semantic text color status (`SemanticStatus`). |
| `disabled` | `boolean` | `false` | Apply disabled styling and block interactive editing, copying, and expansion operations. |
| `bold` | `boolean` | `false` | Format text in bold (`<b>`). |
| `underline` | `boolean` | `false` | Format text with an underline (`<u>`). |
| `delete` | `boolean` | `false` | Format text as deleted (`<del>`). |
| `code` | `boolean` | `false` | Format text as inline code (`<code>`). |
| `mark` | `boolean \| { color: string }` | `false` | Highlight text (`<mark>`), optionally supplying `{ color }` for a custom background color. |
| `ellipsis` | `boolean \| TypographyEllipsisConfig` | `false` | Enable truncation or supply `TypographyEllipsisConfig` for rows, suffix, ellipsis text, CSS mode, expansion, and tooltip/popover hints (see `TypographyEllipsisConfig Props`). |
| `editable` | `boolean` | `false` | Enable inline text editing. |
| `editing` | `boolean` | `-` | Controlled editing session state. |
| `defaultEditing` | `boolean` | `false` | Initial editing state in uncontrolled mode. |
| `editText` | `string` | `-` | Text value supplied to the inline editor; defaults to the rendered element text when omitted. |
| `editTooltipProps` | `Omit<TooltipProps, 'children'>` | `-` | Custom `Tooltip` props for the edit trigger button. |
| `copyable` | `boolean` | `false` | Enable the copy-to-clipboard action button. |
| `copyText` | `string` | `-` | Override the text copied to the clipboard; defaults to the element's text content. |
| `copyDelay` | `number` | `3000` | Feedback reset duration in milliseconds after a successful copy (`0` to `2147483647`). |
| `copyTooltipProps` | `Omit<TooltipProps, 'children'>` | `-` | Custom `Tooltip` props for the copy trigger button. |

### Typography Shared Render Props

Applies to `Typography.Title`, `Typography.Text`, and `Typography.Paragraph`:

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Text content. |
| `renderExpandNode` | `(scope: { expanded: boolean }) => ReactNode` | Custom label renderer for the expand/collapse button, receiving `{ expanded }`. |
| `renderCopyIcon` | `(scope: { copied: boolean }) => ReactNode` | Custom icon renderer for the copy button, receiving `{ copied }`. |
| `renderCopyTooltip` | `(scope: { copied: boolean }) => ReactNode` | Custom tooltip content renderer for the copy button, receiving `{ copied }`. |

### Typography Event Callbacks

Applies to `Typography.Title`, `Typography.Text`, and `Typography.Paragraph`:

| Callback | Parameters | Description |
| --- | --- | --- |
| `onEllipsis` | `(clipped: boolean) => void` | Fired whenever the measured clipping state changes. |
| `onExpand` | `(expanded: boolean) => void` | Fired when toggling expansion via the expand/collapse button. |
| `onEditingChange` | `(editing: boolean) => void` | Fired when the editing session requests to start or end. |
| `onEditStart` | `() => void` | Fired when clicking the edit action starts an editing session. |
| `onEditEnd` | `() => void` | Fired when blur or `Enter` ends an editing session. |
| `onEditTextChange` | `(text: string) => void` | Fired when text changes inside the inline editor input. |
| `onChange` | `(text: string) => void` | Also receives text changes from the inline editor input. |
| `onCopy` | `(text: string) => void` | Fired after copying succeeds, receiving the copied string. |

### TypographyEllipsisConfig Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `number` | `1` | Maximum number of visible lines (positive safe integer). |
| `expandable` | `boolean` | `false` | Show an expand/collapse toggle button (only supported when `css` is `false`). |
| `ellipsisStr` | `string` | `'...'` | Ellipsis marker appended in measured truncation mode. |
| `suffix` | `string` | `''` | Trailing suffix preserved in non-`css` mode. |
| `css` | `boolean` | `false` | Use CSS `-webkit-line-clamp` truncation instead of DOM binary-search measurement. |
| `showTooltip` | `boolean \| { type: 'tooltip'; props?: Omit<TooltipProps, 'children' \| 'reference'> } \| { type: 'popover'; props?: Omit<PopoverProps, 'children' \| 'reference'> }` | `false` | Display the full text in a `Tooltip` or `Popover` while clipped; when omitted, a native `title` attribute is set on the element while clipped. |
