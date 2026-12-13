# Typography 排版

用于展示标题、段落、文本内容，并提供省略、复制与内联编辑能力。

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

`Typography` 渲染为 `article`。`Typography.Title` 使用 `heading` 指定 1 至 6 级标题，默认 1。`Typography.Paragraph` 支持 `blockquote` 和 `spacing="close"`。`Typography.Text` 默认渲染为行内文本。三个内容组件也分别导出为 `TypographyTitle`、`TypographyParagraph` 和 `TypographyText`。

| 用途 | 属性与回调 |
| --- | --- |
| 格式 | `status`、`bold`、`underline`、`delete`、`code`、`mark`。传入 `mark={{ color: "gold" }}` 可指定背景色。 |
| 编辑 | `editable` 开启编辑。`editing` 与 `onEditingChange` 控制编辑状态，`defaultEditing` 指定初始状态。`editText` 与 `onEditTextChange` 控制文本。`onChange(text)` 报告文本变更，`onEditStart()` 和 `onEditEnd()` 报告开始与结束。`editTooltipProps` 配置编辑提示。 |
| 复制 | `copyable` 开启复制。`copyText` 可覆盖正文。`onCopy(text)` 在写入成功后触发。`copyDelay` 指定成功提示时长，单位为毫秒，默认 3000。`copyTooltipProps` 配置提示。 |
| 截断 | `ellipsis` 接受布尔值或配置对象。可设置 `rows`、`expandable`、`ellipsisStr`、`suffix` 和 `showTooltip`。`css: true` 使用 CSS 限行。`onEllipsis(clipped)` 报告溢出变化，`onExpand(expanded)` 报告展开与折叠。 |
| 自定义内容 | `children` 为正文，`renderCopyIcon({ copied })`、`renderCopyTooltip({ copied })` 和 `renderExpandNode({ expanded })` 自定义操作内容。`disabled` 禁用操作。 |
