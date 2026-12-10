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
          图文堆叠
        </CCheckbox>
        <CCheckbox
          checked={vertical}
          onValueChange={(next) => setVertical(next === true)}
        >
          纵向按钮组
        </CCheckbox>
        <CCheckbox
          checked={loading}
          onValueChange={(next) => setLoading(next === true)}
        >
          首个按钮加载中
        </CCheckbox>
      </CSpace>
      <CButton.Group
        aria-label="保存或取消"
        status="primary"
        stacked={stacked}
        vertical={vertical}
      >
        <CButton icon={<CIconCheck />} loading={loading}>
          保存
        </CButton>
        <CButton icon={<CIconClose />}>取消</CButton>
      </CButton.Group>
    </CSpace>
  );
}
