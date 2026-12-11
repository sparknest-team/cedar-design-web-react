import { useState } from "react";
export default function EmptyVisibility() {
  const [showIcon, setShowIcon] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CButton onClick={() => setShowIcon(!showIcon)}>Toggle icon</CButton>
        <CButton onClick={() => setShowDescription(!showDescription)}>
          Toggle description
        </CButton>
      </CSpace>
      <CEmpty
        data-demo-empty
        description="Dynamic empty state"
        showIcon={showIcon}
        showDescription={showDescription}
      />
    </CSpace>
  );
}
