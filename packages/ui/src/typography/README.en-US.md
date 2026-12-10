# Delivery instructions

Use the copy button beside the pickup code to copy the number.

```tsx
import { useState } from "react";

export default function PickupInstructions() {
  const [title, setTitle] = useState("Delivery instructions");
  return (
    <CTypography>
      <CTypography.Title heading={3} editable editText={title} onEditTextChange={setTitle} aria-label="Delivery instructions">
        {title}
      </CTypography.Title>
      <CTypography.Paragraph style={{ maxWidth: "20em" }} ellipsis={{ rows: 2, expandable: true, showTooltip: true }}>
        Show your pickup code at reception. If the desk is unattended, use the intercom on the right side of the lobby and verify the recipient’s name before collecting the parcel.
      </CTypography.Paragraph>
      <CTypography.Paragraph style={{ maxWidth: "16em" }} copyable
        ellipsis={{ css: true, rows: 1, showTooltip: { type: "popover" } }}>
        For an after-hours pickup, contact the duty officer in advance to confirm the entrance and collection time.
      </CTypography.Paragraph>
      <CTypography.Paragraph spacing="close">
        Pickup code <CTypography.Text code copyable copyText="4518">4518</CTypography.Text>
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
