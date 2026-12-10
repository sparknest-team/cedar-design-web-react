import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function Sizes() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [elevation, setElevation] = useState(false);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <CRadio.Group aria-label="分页尺寸" editMode="direct" options={[...sizes]} value={size}
          onValueChange={value => setSize(value as typeof size)} />
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}><CSwitch aria-label="阴影" editMode="direct" value={elevation}
          onValueChange={value => setElevation(value === true)} /> 阴影</div>
        <CPagination size={size} elevation={elevation} total={50} showPageSize showJumper aria-label="分页" />
      </div>
    </CConfigProvider>
  );
}
