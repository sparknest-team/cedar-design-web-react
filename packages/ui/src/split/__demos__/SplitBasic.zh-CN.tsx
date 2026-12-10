import { useState } from "react";

export default function SplitBasic() {
  const [size, setSize] = useState<string | number>(0.5);
  return (
    <div>
      <CSplit
        size={size}
        onSizeChange={setSize}
        min="80px"
        ariaLabel="调整导航面板宽度"
        style={{ height: 200, width: "100%", minWidth: 0, border: "1px solid var(--c-color-border-2)" }}
        first={<CTypography.Paragraph>导航</CTypography.Paragraph>}
        second={<CTypography.Paragraph>内容</CTypography.Paragraph>}
      />
    </div>
  );
}
