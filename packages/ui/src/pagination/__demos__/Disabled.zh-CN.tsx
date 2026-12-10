import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function Disabled() {
  const [disabled, setDisabled] = useState(true);
  const [single, setSingle] = useState(false);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <CSwitch aria-label="禁用" editMode="direct" value={disabled}
            onValueChange={value => setDisabled(value === true)} /> 禁用
          <CSwitch aria-label="单页" editMode="direct" value={single}
            onValueChange={value => setSingle(value === true)} /> 单页
        </div>
        <CPagination total={single ? 5 : 200} disabled={disabled} hideOnSinglePage showJumper showPageSize showTotal />
      </div>
    </CConfigProvider>
  );
}
