import { useState } from "react";

export default function CardDemo() {
  const [floating, setFloating] = useState(false);
  return (
    <CCard
      floating={floating}
      onFloatingChange={setFloating}
      title="Project overview"
      floatingDuration={250}
      footer={
        <CButton status="primary" onClick={() => setFloating(true)}>
          Expand
        </CButton>
      }
      floatingContent={<p style={{ padding: 16 }}>Expanded project details.</p>}
      closeButton={
        <CButton
          aria-label="Close expanded card"
          onClick={event => {
            event.stopPropagation();
            setFloating(false);
          }}
        >
          Close
        </CButton>
      }
    >
      Summary content
    </CCard>
  );
}
