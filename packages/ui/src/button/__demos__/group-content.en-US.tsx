import { useState } from "react";

export default function ButtonGroupContent() {
  const [stacked, setStacked] = useState(false);
  const [vertical, setVertical] = useState(false);
  const [loading, setLoading] = useState(false);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox
          checked={stacked}
          onValueChange={(next) => setStacked(next === true)}
        >
          Stacked labels
        </CCheckbox>
        <CCheckbox
          checked={vertical}
          onValueChange={(next) => setVertical(next === true)}
        >
          Vertical group
        </CCheckbox>
        <CCheckbox
          checked={loading}
          onValueChange={(next) => setLoading(next === true)}
        >
          Load first action
        </CCheckbox>
      </CSpace>
      <CButton.Group
        aria-label="Save or cancel"
        status="primary"
        stacked={stacked}
        vertical={vertical}
      >
        <CButton icon={<CIconCheck />} loading={loading}>
          Save
        </CButton>
        <CButton icon={<CIconClose />}>Cancel</CButton>
      </CButton.Group>
    </CSpace>
  );
}
