import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function FullFeatures() {
  const [total, setTotal] = useState(true);
  const [jumper, setJumper] = useState(true);
  const [pageSize, setPageSize] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <CSwitch aria-label="Total" editMode="direct" value={total}
            onValueChange={value => setTotal(value === true)} /> Total
          <CSwitch aria-label="Jumper" editMode="direct" value={jumper}
            onValueChange={value => setJumper(value === true)} /> Jumper
          <CSwitch aria-label="Page size" editMode="direct" value={pageSize}
            onValueChange={value => setPageSize(value === true)} /> Page size
        </div>
        <CPagination total={125} showTotal={total} showJumper={jumper} showPageSize={pageSize} />
      </div>
    </CConfigProvider>
  );
}
