import { useState } from "react";

const tile = { padding: 8, background: "color-mix(in srgb, currentColor 9%, transparent)" };

export default function GridBasic() {
  const [rtl, setRtl] = useState(false);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>Right to left</CCheckbox>
      <CGrid cols={6} rowGap={8} colGap={8} dir={rtl ? "rtl" : "ltr"}>
        <CGrid.Item span={2}><div style={tile}>Receive</div></CGrid.Item>
        <CGrid.Item span={2} offset={1}><div style={tile}>Inspect</div></CGrid.Item>
        <CGrid.Item span={6}><div style={tile}>Summary</div></CGrid.Item>
      </CGrid>
    </CSpace>
  );
}
