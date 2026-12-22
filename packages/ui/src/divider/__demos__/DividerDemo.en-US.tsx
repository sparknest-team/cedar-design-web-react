import { useState } from "react";

export default function SectionDivider() {
  const [compact, setCompact] = useState(false);
  return <section>
    <CCheckbox checked={compact} onValueChange={checked => setCompact(checked === true)}>Compact spacing</CCheckbox>
    <CDivider description="Delivery details" textAlign="start" type="dashed"
      inset={[12, 24]} spacing={compact ? 4 : 16} />
  </section>;
}
