import { useState } from "react";

export default function TypographyParagraphs() {
  const [close, setClose] = useState(false);
  const spacing = close ? "close" : "default";

  return (
    <CTypography>
      <CSpace direction="column" align="flex-start" size={12}>
        <CCheckbox checked={close} onValueChange={next => setClose(next === true)}>
          Use compact paragraph spacing
        </CCheckbox>
        <CTypography.Paragraph spacing={spacing}>
          The release notes describe what has changed.
        </CTypography.Paragraph>
        <CTypography.Paragraph spacing={spacing} blockquote>
          Please include the browser and version when reporting an issue.
        </CTypography.Paragraph>
      </CSpace>
    </CTypography>
  );
}
