import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const sizes = ["xs", "sm", "md", "lg", "xl"] as const;

export default function Sizes() {
  const [size, setSize] = useState<(typeof sizes)[number]>("md");
  const [elevation, setElevation] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <CRadio.Group aria-label="Pagination size" editMode="direct" options={[...sizes]} value={size}
          onValueChange={value => setSize(value as typeof size)} />
        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: 12 }}><CSwitch aria-label="Elevation" editMode="direct" value={elevation}
          onValueChange={value => setElevation(value === true)} /> Elevation</div>
        <CPagination size={size} elevation={elevation} total={50} showPageSize showJumper aria-label="Pagination" />
      </div>
    </CConfigProvider>
  );
}
