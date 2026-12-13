import { useState } from "react";

export default function TypographyOperations() {
  const [text, setText] = useState("Click the icon to edit this text.");

  return (
    <CTypography>
      <CTypography.Paragraph copyable>Click the icon to copy this text.</CTypography.Paragraph>
      <CTypography.Paragraph editable editText={text} onEditTextChange={setText}>
        {text}
      </CTypography.Paragraph>
    </CTypography>
  );
}
