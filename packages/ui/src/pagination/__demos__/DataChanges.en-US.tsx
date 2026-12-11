import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function DataChanges() {
  const [total, setTotal] = useState(200);
  const [page, setPage] = useState(18);
  const [autoAdjust, setAutoAdjust] = useState(true);
  function reset() {
    setTotal(200);
    setPage(18);
  }
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <CSwitch aria-label="Auto adjust" editMode="direct" value={autoAdjust}
            onValueChange={value => setAutoAdjust(value === true)} /> Auto adjust
          <CButton onClick={() => setTotal(25)}>Reduce total</CButton>
          <CButton onClick={reset}>Reset</CButton>
        </div>
        <CPagination modelValue={page} onChange={setPage} total={total} autoAdjust={autoAdjust} showTotal showPageSize />
        <span>Current: {page} · Total: {total}</span>
      </div>
    </CConfigProvider>
  );
}
