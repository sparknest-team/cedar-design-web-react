import { useState } from "react";

export default function TypographyTitles() {
  const [compact, setCompact] = useState(false);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={compact} onValueChange={next => setCompact(next === true)}>
        使用四级标题
      </CCheckbox>
      <CTypography.Title heading={compact ? 4 : 2}>产品更新</CTypography.Title>
    </CSpace>
  );
}
