import { useState } from "react";
export default function EmptyVisibility() {
  const [showIcon, setShowIcon] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CButton onClick={() => setShowIcon(!showIcon)}>切换图标</CButton>
        <CButton onClick={() => setShowDescription(!showDescription)}>
          切换描述
        </CButton>
      </CSpace>
      <CEmpty
        data-demo-empty
        description="动态空状态"
        showIcon={showIcon}
        showDescription={showDescription}
      />
    </CSpace>
  );
}
