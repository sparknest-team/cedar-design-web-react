import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function PageWindow() {
  const [buffer, setBuffer] = useState(2);
  const [more, setMore] = useState(false);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <div style={{ display: "grid", gap: 16, minWidth: 0 }}>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
          <CRadio.Group aria-label="缓冲页数" editMode="direct" value={buffer}
            options={[0, 1, 2].map(value => ({ value, label: `缓冲 ${value}` }))}
            onValueChange={value => setBuffer(Number(value))} />
          <CSwitch aria-label="显示更多" editMode="direct" value={more}
            onValueChange={value => setMore(value === true)} /> 显示更多
        </div>
        <CPagination total={500} defaultValue={12} bufferSize={buffer} showMore={more} responsive={false} />
      </div>
    </CConfigProvider>
  );
}
