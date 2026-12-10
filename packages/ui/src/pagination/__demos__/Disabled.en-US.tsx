import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function Disabled() {
  const [disabled, setDisabled] = useState(true);
  const [single, setSingle] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}>
          <CSwitch aria-label="Disabled" editMode="direct" value={disabled}
            onValueChange={value => setDisabled(value === true)} /> Disabled
          <CSwitch aria-label="Single page" editMode="direct" value={single}
            onValueChange={value => setSingle(value === true)} /> Single page
        </div>
        <CPagination total={single ? 5 : 200} disabled={disabled} hideOnSinglePage showJumper showPageSize showTotal />
      </div>
    </CConfigProvider>
  );
}
