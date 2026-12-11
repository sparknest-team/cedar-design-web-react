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
        {offset ? "隐藏偏移" : "显示偏移"}
      </CButton>
      <CCollapse value={activeNames} onChange={setActiveNames} offset={offset}>
        <CCollapse.Item title="北京今日头条科技有限公司" name="1">
          <div>北京今日头条科技有限公司</div>
        </CCollapse.Item>
        <CCollapse.Item title="北京今日头条科技有限公司" name="2">
          <div>北京今日头条科技有限公司</div>
        </CCollapse.Item>
        <CCollapse.Item title="北京今日头条科技有限公司" name="3">
          <div>北京今日头条科技有限公司</div>
        </CCollapse.Item>
      </CCollapse>
    </CSpace>
  );
}
