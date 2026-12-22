import { useState } from "react";

export default function SectionDivider() {
  const [compact, setCompact] = useState(false);
  return <section>
    <CCheckbox checked={compact} onValueChange={checked => setCompact(checked === true)}>紧凑间距</CCheckbox>
    <CDivider description="配送信息" textAlign="start" type="dashed"
      inset={[12, 24]} spacing={compact ? 4 : 16} />
  </section>;
}
