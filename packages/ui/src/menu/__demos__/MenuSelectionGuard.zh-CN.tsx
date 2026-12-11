import { useState } from "react";
import type { MenuValue } from "@cedar-design/ui-react/menu";

export default function MenuSelectionGuard() {
  const [allowed, setAllowed] = useState(false);
  const [selected, setSelected] = useState<MenuValue>();

  return <div style={{ display: "grid", gap: 8, maxWidth: 360 }}>
    <label>
      <input type="checkbox" checked={allowed} onChange={event => setAllowed(event.currentTarget.checked)} /> {"允许归档"}
    </label>
    <CMenu modelValue={selected} onModelValueChange={setSelected}
      content={<CMenuOption value="archive" onClick={event => {
        if (!allowed) event.preventDefault();
      }}>{"归档报告"}</CMenuOption>}>
      <button type="button">{"报告操作"}</button>
    </CMenu>
    <output>{"选中项"} {selected === "archive" ? "归档报告" : "无"}</output>
  </div>;
}
