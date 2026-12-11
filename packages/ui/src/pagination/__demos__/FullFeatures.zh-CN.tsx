import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function FullFeatures() {
  const [total, setTotal] = useState(true);
  const [jumper, setJumper] = useState(true);
  const [pageSize, setPageSize] = useState(true);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <CSwitch aria-label="总数" editMode="direct" value={total}
            onValueChange={value => setTotal(value === true)} /> 总数
          <CSwitch aria-label="跳页" editMode="direct" value={jumper}
            onValueChange={value => setJumper(value === true)} /> 跳页
          <CSwitch aria-label="每页条数" editMode="direct" value={pageSize}
            onValueChange={value => setPageSize(value === true)} /> 每页条数
        </div>
        <CPagination total={125} showTotal={total} showJumper={jumper} showPageSize={pageSize} />
      </div>
    </CConfigProvider>
  );
}
