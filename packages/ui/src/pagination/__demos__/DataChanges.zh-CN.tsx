import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function DataChanges() {
  const [total, setTotal] = useState(200);
  const [page, setPage] = useState(18);
  const [autoAdjust, setAutoAdjust] = useState(true);
  function reset() {
    setTotal(200);
    setPage(18);
  }
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <CSwitch aria-label="自动调整" editMode="direct" value={autoAdjust}
            onValueChange={value => setAutoAdjust(value === true)} /> 自动调整
          <CButton onClick={() => setTotal(25)}>减少总数</CButton>
          <CButton onClick={reset}>重置</CButton>
        </div>
        <CPagination modelValue={page} onChange={setPage} total={total} autoAdjust={autoAdjust} showTotal showPageSize />
        <span>当前页：{page} · 总数：{total}</span>
      </div>
    </CConfigProvider>
  );
}
