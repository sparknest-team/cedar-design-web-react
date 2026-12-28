## API

Import `Typography`, its named subcomponents `TypographyTitle` (`Typography.Title`), `TypographyText` (`Typography.Text`), and `TypographyParagraph` (`Typography.Paragraph`), and `TypographyEllipsisConfig` from `@cedar-design/ui-react/typography`, and its stylesheet from `@cedar-design/ui-react/typography/style`.

Use `Typography` as an `<article>` container, `Typography.Title` for headings (`<h1>`–`<h6>`), `Typography.Text` for inline or truncated text, and `Typography.Paragraph` for grouped paragraph or blockquote content. All components accept native `HTMLAttributes<HTMLElement>` attributes.

### Typography Slots

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Article body content. |

Applies to `Typography.Title`, `Typography.Text`, and `Typography.Paragraph`:

| Prop | Parameters / Type | Description |
| --- | --- | --- |
| `children` | `ReactNode` | Text content. |
| `renderExpandNode` | `(scope: { expanded: boolean }) => ReactNode` | Custom label renderer for the expand/collapse button, receiving `{ expanded }`. |
| `renderCopyIcon` | `(scope: { copied: boolean }) => ReactNode` | Custom icon renderer for the copy button, receiving `{ copied }`. |
| `renderCopyTooltip` | `(scope: { copied: boolean }) => ReactNode` | Custom tooltip content renderer for the copy button, receiving `{ copied }`. |

### Typography Methods

`Typography` forwards `ref` (`TypographyInstance`) to the root `HTMLElement` (`<article>`).

### TypographyTitle Props

Inherits all props from `Typography Shared Text Props`, `Typography Shared Render Props`, and `Typography Event Callbacks` below, plus:

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `heading` | Heading level from `1` to `6`, rendering `<h1>` through `<h6>` (`TypographyHeadingLevel`). | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `1` |

### TypographyTitle Methods

`Typography.Title` forwards `ref` (`TypographyTitleInstance`) to the `HTMLHeadingElement`.

### TypographyParagraph Props

Inherits all props from `Typography Shared Text Props`, `Typography Shared Render Props`, and `Typography Event Callbacks` below, plus:

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `blockquote` | Render the paragraph as a `<blockquote>` element. | `boolean` | `false` |
| `spacing` | Paragraph line/block spacing mode (`TypographyParagraphSpacing`). | `'default' \| 'close'` | `'default'` |

### TypographyParagraph Methods

`Typography.Paragraph` forwards `ref` (`TypographyParagraphInstance`) to `HTMLDivElement` by default, or `HTMLQuoteElement` when `blockquote` is enabled.

### TypographyText Methods

`Typography.Text` supports all `Typography Shared Text Props`, `Typography Shared Render Props`, and `Typography Event Callbacks` below. Its `ref` (`TypographyTextInstance`) points to `HTMLSpanElement` by default, or `HTMLDivElement` when `ellipsis` is enabled.

### Typography Props

The following props apply to `Typography.Title`, `Typography.Text`, and `Typography.Paragraph`:

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `status` | Semantic text color status (`SemanticStatus`). | `'default' \| 'primary' \| 'secondary' \| 'tertiary' \| 'info' \| 'success' \| 'warning' \| 'danger'` | `-` |
| `disabled` | Apply disabled styling and block interactive editing, copying, and expansion operations. | `boolean` | `false` |
| `bold` | Format text in bold (`<b>`). | `boolean` | `false` |
| `underline` | Format text with an underline (`<u>`). | `boolean` | `false` |
| `delete` | Format text as deleted (`<del>`). | `boolean` | `false` |
| `code` | Format text as inline code (`<code>`). | `boolean` | `false` |
| `mark` | Highlight text (`<mark>`), optionally supplying `{ color }` for a custom background color. | `boolean \| { color: string }` | `false` |
| `ellipsis` | Enable truncation or supply `TypographyEllipsisConfig` for rows, suffix, ellipsis text, CSS mode, expansion, and tooltip/popover hints (see `TypographyEllipsisConfig Props`). | `boolean \| TypographyEllipsisConfig` | `false` |
| `editable` | Enable inline text editing. | `boolean` | `false` |
| `editing` | Controlled editing session state. | `boolean` | `-` |
| `defaultEditing` | Initial editing state in uncontrolled mode. | `boolean` | `false` |
| `editText` | Text value supplied to the inline editor; defaults to the rendered element text when omitted. | `string` | `-` |
| `editTooltipProps` | Custom `Tooltip` props for the edit trigger button. | `Omit<TooltipProps, 'children'>` | `-` |
| `copyable` | Enable the copy-to-clipboard action button. | `boolean` | `false` |
| `copyText` | Override the text copied to the clipboard; defaults to the element's text content. | `string` | `-` |
| `copyDelay` | Feedback reset duration in milliseconds after a successful copy (`0` to `2147483647`). | `number` | `3000` |
| `copyTooltipProps` | Custom `Tooltip` props for the copy trigger button. | `Omit<TooltipProps, 'children'>` | `-` |

### Typography Events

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

| Prop | Description | Type | Default |
| --- | --- | --- | --- |
| `rows` | Maximum number of visible lines (positive safe integer). | `number` | `1` |
| `expandable` | Show an expand/collapse toggle button (only supported when `css` is `false`). | `boolean` | `false` |
| `ellipsisStr` | Ellipsis marker appended in measured truncation mode. | `string` | `'...'` |
| `suffix` | Trailing suffix preserved in non-`css` mode. | `string` | `''` |
| `css` | Use CSS `-webkit-line-clamp` truncation instead of DOM binary-search measurement. | `boolean` | `false` |
| `showTooltip` | Display the full text in a `Tooltip` or `Popover` while clipped; when omitted, a native `title` attribute is set on the element while clipped. | `boolean \| { type: 'tooltip'; props?: Omit<TooltipProps, 'children' \| 'reference'> } \| { type: 'popover'; props?: Omit<PopoverProps, 'children' \| 'reference'> }` | `false` |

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

Use these variables to customize the component. Defaults may vary by the selector condition shown. Each variable applies to the corresponding size, variant and interaction states.

<div class="token-reference-table" style="max-width: 100%; overflow-x: auto;">

| Variable                                          | Default / condition                   | Affected styles                                                          |
| ------------------------------------------------- | ------------------------------------- | ------------------------------------------------------------------------ |
| `--c-typography-blockquote-background-color`      | `var(--c-sys-color-surface-default)`                 | `background-color`                                                       |
| `--c-typography-blockquote-border-left-color`     | `var(--c-color-neutral-6)`            | `border-inline-start`                                                    |
| `--c-typography-blockquote-border-width`          | `var(--c-border-width-2)`             | `border-inline-start`                                                    |
| `--c-typography-blockquote-padding-left`          | `var(--c-sys-space-4)`                | `padding-inline-start`                                                   |
| `--c-typography-code-background-color`            | `var(--c-color-neutral-2)`            | `background-color`                                                       |
| `--c-typography-code-border-color`                | `var(--c-color-neutral-3)`            | `border`                                                                 |
| `--c-typography-code-border-radius`               | `var(--c-sys-radius-sm)`              | `border-radius`                                                          |
| `--c-typography-code-text-color`                  | `var(--c-sys-color-content-secondary)`               | `color`                                                                  |
| `--c-typography-edit-border-width`                | `var(--c-sys-border-width)`           | `inset-inline-start`, `margin-bottom`, `margin-inline-end`, `margin-top` |
| `--c-typography-edit-padding-horizontal`          | `var(--c-sys-space-5)`                | `inset-inline-start`, `margin-inline-end`                                |
| `--c-typography-edit-padding-vertical`            | `var(--c-sys-space-2)`                | `margin-bottom`, `margin-top`                                            |
| `--c-typography-expand-margin-horizontal`                  | `var(--c-sys-space-2)`                | `margin`                                                                 |
| `--c-typography-expand-text-color`                | `var(--c-sys-color-content-brand)`    | `color`                                                                  |
| `--c-typography-expand-text-color-hover`          | `var(--c-primary-5)`                  | `color`                                                                  |
| `--c-typography-font-size-h1`                     | `var(--c-font-size-display-1)`        | `font-size`                                                              |
| `--c-typography-font-size-h2`                     | `var(--c-size-8)`                     | `font-size`                                                              |
| `--c-typography-font-size-h3`                     | `var(--c-size-7)`                     | `font-size`                                                              |
| `--c-typography-font-size-h4`                     | `var(--c-font-size-title-3)`          | `font-size`                                                              |
| `--c-typography-font-size-h5`                     | `var(--c-font-size-title-2)`          | `font-size`                                                              |
| `--c-typography-font-size-h6`                     | `var(--c-font-size-title-1)`          | `font-size`                                                              |
| `--c-typography-heading-font-weight`              | `var(--c-sys-font-weight-medium)`     | `font-weight`                                                            |
| `--c-typography-heading-margin-bottom`            | `0`                                   | `margin-bottom`                                                          |
| `--c-typography-heading-margin-top`               | `0`                                   | `margin-top`                                                             |
| `--c-typography-icon-copy-background-color`       | `transparent`                         | `background-color`                                                       |
| `--c-typography-icon-copy-background-color-hover` | `var(--c-sys-color-fill-subtle)`               | `background-color`                                                       |
| `--c-typography-icon-copy-color`                  | `var(--c-sys-color-content-secondary)`               | `color`                                                                  |
| `--c-typography-icon-copy-color-copied`           | `var(--c-sys-color-content-success)`  | `color`                                                                  |
| `--c-typography-icon-copy-color-hover`            | `var(--c-sys-color-content-secondary)`               | `color`                                                                  |
| `--c-typography-icon-edit-background-color`       | `transparent`                         | `background-color`                                                       |
| `--c-typography-icon-edit-background-color-hover` | `var(--c-sys-color-fill-subtle)`               | `background-color`                                                       |
| `--c-typography-icon-edit-color`                  | `var(--c-sys-color-content-secondary)`               | `color`                                                                  |
| `--c-typography-icon-edit-color-hover`            | `var(--c-sys-color-content-secondary)`               | `color`                                                                  |
| `--c-typography-list-item-margin-left`            | `var(--c-sys-space-7)`                | `margin-inline-start`                                                    |
| `--c-typography-operation-border-radius`          | `var(--c-sys-radius-sm)`              | `border-radius`                                                          |
| `--c-typography-operation-margin-left`            | `var(--c-sys-space-1)`                | `margin-inline-start`                                                    |
| `--c-typography-operation-padding`                | `var(--c-sys-space-1)`                | `padding`                                                                |
| `--c-typography-paragraph-line-height`            | `var(--c-line-height)`                | `line-height`                                                            |
| `--c-typography-paragraph-line-height-close`      | `1.3`                                 | `line-height`                                                            |
| `--c-typography-text-background-color-mark`       | `var(--c-yellow-4)`                   | `background-color`                                                       |
| `--c-typography-text-color`                       | `var(--c-sys-color-content-primary)`               | `color`                                                                  |
| `--c-typography-text-color-disabled`              | `var(--c-sys-color-content-decorative)`               | `color`                                                                  |
| `--c-typography-text-color-error`                 | `var(--c-sys-color-content-danger)`   | `color`                                                                  |
| `--c-typography-text-color-info`                  | `var(--c-sys-color-content-info)`     | `color`                                                                  |
| `--c-typography-text-color-primary`               | `var(--c-sys-color-content-brand)`    | `color`                                                                  |
| `--c-typography-text-color-secondary`             | `var(--c-sys-color-content-secondary)`               | `color`                                                                  |
| `--c-typography-text-color-success`               | `var(--c-sys-color-content-success)`  | `color`                                                                  |
| `--c-typography-text-color-tertiary`              | `var(--c-sys-color-content-tertiary)` | `color`                                                                  |
| `--c-typography-text-color-warning`               | `var(--c-sys-color-content-warning)`  | `color`                                                                  |
| `--c-typography-text-font-weight-bold`            | `var(--c-sys-font-weight-medium)`     | `font-weight`                                                            |
| `--c-typography-text-margin-code-horizontal`      | `var(--c-sys-space-1)`                | `margin`                                                                 |
| `--c-typography-text-padding-code-horizontal`     | `var(--c-sys-space-4)`                | `padding`                                                                |
| `--c-typography-text-padding-code-vertical`       | `var(--c-sys-space-1)`                | `padding`                                                                |

</div>

Apply overrides to the rendered component root or the actual popup ancestor. For example, add the following class to that element and replace the value as needed:

```css
.component-theme {
  --c-typography-blockquote-border-left-color: var(--c-color-neutral-6);
}
```

Explicit inline styles and props that write the same CSS property take precedence over stylesheet defaults. When rendered through a Portal, ordinary CSS variables inherit from the actual DOM mount location. When using ThemeProvider, follow its local-theme and popup configuration rules. Override the component variable directly for local styling; root-level aliases are not recalculated merely because a descendant system variable changes. Internal variables are not public APIs.

<!-- component-css-variables:end -->
