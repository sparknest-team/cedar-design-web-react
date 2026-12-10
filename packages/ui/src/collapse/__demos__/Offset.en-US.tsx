import { useState } from "react";
import type { CollapseActiveNames } from "@cedar-design/ui-react/collapse";

export default function Offset() {
  const [offset, setOffset] = useState(true);
  const [activeNames, setActiveNames] = useState<CollapseActiveNames>([
    "1",
    "2",
  ]);
  return (
    <CSpace direction="column" style={{ width: "100%" }}>
      <CButton onClick={() => setOffset(!offset)}>
        {offset ? "Hide offset" : "Show offset"}
      </CButton>
      <CCollapse value={activeNames} onChange={setActiveNames} offset={offset}>
        <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="1">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </CCollapse.Item>
        <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="2">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </CCollapse.Item>
        <CCollapse.Item title="Beijing Toutiao Technology Co., Ltd." name="3">
          <div>Beijing Toutiao Technology Co., Ltd.</div>
        </CCollapse.Item>
      </CCollapse>
    </CSpace>
  );
}
