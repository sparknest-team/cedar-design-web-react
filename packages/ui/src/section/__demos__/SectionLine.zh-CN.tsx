import { useState } from "react";

export default function SectionLine() {
  const [showDetails, setShowDetails] = useState(true);

  return (
    <CSection title="取件说明" headingLevel={3} showMarker
      extra={<CButton size="sm" aria-expanded={showDetails} onClick={() => setShowDetails(value => !value)}>
        {showDetails ? "隐藏说明" : "显示说明"}
      </CButton>}>
      {showDetails && <p>请在前台出示取件码。</p>}
    </CSection>
  );
}
