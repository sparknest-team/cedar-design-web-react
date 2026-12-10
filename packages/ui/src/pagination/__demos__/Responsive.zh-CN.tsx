import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function Responsive() {
  const [width, setWidth] = useState(360);
  const [responsive, setResponsive] = useState(true);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: 16, minWidth: 0 }}>
        <CRadio.Group aria-label="容器宽度" editMode="direct" value={width}
          options={[280, 360, 480, 640].map(value => ({ value, label: `${value}px` }))}
          onValueChange={value => setWidth(Number(value))} />
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <CSwitch aria-label="响应式" editMode="direct" value={responsive}
            onValueChange={value => setResponsive(value === true)} /> 响应式
        </div>
        <div style={{ width, maxWidth: "100%" }}>
          <CPagination total={250} responsive={responsive} showTotal showJumper showPageSize />
        </div>
      </div>
    </CConfigProvider>
  );
}
