import { useState } from "react";
import type { MenuValue } from "@cedar-design/ui-react/menu";

export default function MenuSelectionGuard() {
  const [allowed, setAllowed] = useState(false);
  const [selected, setSelected] = useState<MenuValue>();

  return <div style={{ display: "grid", gap: 8, maxWidth: 360 }}>
    <CCheckbox checked={allowed} onValueChange={checked => setAllowed(checked === true)}>
      允许归档
    </CCheckbox>
    <CMenu modelValue={selected} onModelValueChange={setSelected}
      content={<CMenuOption value="archive" onClick={event => {
        if (!allowed) event.preventDefault();
      }}>{"归档报告"}</CMenuOption>}>
      <CButton size="sm">{"报告操作"}</CButton>
    </CMenu>
    <output>{"选中项"} {selected === "archive" ? "归档报告" : "无"}</output>
  </div>;
}
