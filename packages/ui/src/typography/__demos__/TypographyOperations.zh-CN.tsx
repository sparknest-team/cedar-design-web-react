import { useState } from "react";

export default function TypographyOperations() {
  const [text, setText] = useState("点击图标编辑这段文本。");

  return (
    <CTypography>
      <CTypography.Paragraph copyable>点击图标复制这段文本。</CTypography.Paragraph>
      <CTypography.Paragraph editable editText={text} onEditTextChange={setText}>
        {text}
      </CTypography.Paragraph>
    </CTypography>
  );
}
