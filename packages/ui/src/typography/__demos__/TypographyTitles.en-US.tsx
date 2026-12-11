import { useState } from "react";

export default function TypographyTitles() {
  const [compact, setCompact] = useState(false);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={compact} onValueChange={next => setCompact(next === true)}>
        Use a level-four heading
      </CCheckbox>
      <CTypography.Title heading={compact ? 4 : 2}>Product update</CTypography.Title>
    </CSpace>
  );
}
