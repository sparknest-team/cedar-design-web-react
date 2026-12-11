import { useState } from "react";

export default function SectionLine() {
  const [showDetails, setShowDetails] = useState(true);

  return (
    <CSection title="Pickup notes" headingLevel={3} showMarker
      extra={<button type="button" aria-expanded={showDetails} onClick={() => setShowDetails(value => !value)}>
        {showDetails ? "Hide notes" : "Show notes"}
      </button>}>
      {showDetails && <p>Have your pickup code ready at the front desk.</p>}
    </CSection>
  );
}
