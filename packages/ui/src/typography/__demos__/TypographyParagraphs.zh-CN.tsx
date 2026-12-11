import { useState } from "react";

export default function TypographyParagraphs() {
  const [close, setClose] = useState(false);
  const spacing = close ? "close" : "default";

  return (
    <CTypography>
      <CSpace direction="column" align="flex-start" size={12}>
        <CCheckbox checked={close} onValueChange={next => setClose(next === true)}>
          使用紧凑段落间距
        </CCheckbox>
        <CTypography.Paragraph spacing={spacing}>
          发布说明记录了本次更新的内容。
        </CTypography.Paragraph>
        <CTypography.Paragraph spacing={spacing} blockquote>
          反馈问题时请附上浏览器及其版本。
        </CTypography.Paragraph>
      </CSpace>
    </CTypography>
  );
}
