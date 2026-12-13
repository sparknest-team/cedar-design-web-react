# Typography

Format headings, paragraphs and inline text with optional ellipsis, copy and inline edit actions.

```tsx
export default function TypographyBasic() {
  return (
    <CTypography>
      <CTypography.Title>Design system</CTypography.Title>
      <CTypography.Paragraph>
        The component library defines a set of default particle variables, and a custom theme is to{" "}
        <CTypography.Text mark>customize</CTypography.Text> and{" "}
        <CTypography.Text underline>overwrite</CTypography.Text> this variable list.
      </CTypography.Paragraph>
      <CTypography.Paragraph blockquote>
        Build a <CTypography.Text code>prototype</CTypography.Text>,{" "}
        <CTypography.Text code>product</CTypography.Text> or{" "}
        <CTypography.Text code>process</CTypography.Text>.
      </CTypography.Paragraph>
    </CTypography>
  );
}
```

## API

`Typography` renders an `article`. Set `heading` on `Typography.Title` to a level from 1 to 6. The default is 1. `Typography.Paragraph` supports `blockquote` and `spacing="close"`. `Typography.Text` renders inline by default. The three content components are also exported as `TypographyTitle`, `TypographyParagraph`, and `TypographyText`.

| Feature | Props and callbacks |
| --- | --- |
| Formatting | Use `status`, `bold`, `underline`, `delete`, `code`, and `mark`. Pass `mark={{ color: "gold" }}` to set the highlight color. |
| Editing | Enable `editable`. Control the editing state with `editing` and `onEditingChange`, or initialize it with `defaultEditing`. Use `editText` and `onEditTextChange` for controlled text. `onChange(text)` reports changes. `onEditStart()` and `onEditEnd()` report entry and exit. Configure the edit tooltip with `editTooltipProps`. |
| Copying | Enable `copyable`. Set `copyText` to override the content. `onCopy(text)` fires after a successful write. `copyDelay` sets the feedback duration in milliseconds and defaults to 3000. Configure the tooltip with `copyTooltipProps`. |
| Truncation | `ellipsis` accepts a boolean or an object with `rows`, `expandable`, `ellipsisStr`, `suffix`, and `showTooltip`. Set `css: true` for CSS line clamping. `onEllipsis(clipped)` reports overflow changes. `onExpand(expanded)` reports expansion and collapse. |
| Custom content | Supply the body as `children`. Customize operations with `renderCopyIcon({ copied })`, `renderCopyTooltip({ copied })`, and `renderExpandNode({ expanded })`. Set `disabled` to disable operations. |
