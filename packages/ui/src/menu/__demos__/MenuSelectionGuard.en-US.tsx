import { useState } from "react";
import type { MenuValue } from "@cedar-design/ui-react/menu";

export default function MenuSelectionGuard() {
  const [allowed, setAllowed] = useState(false);
  const [selected, setSelected] = useState<MenuValue>();

  return <div style={{ display: "grid", gap: 8, maxWidth: 360 }}>
    <CCheckbox checked={allowed} onValueChange={checked => setAllowed(checked === true)}>
      Allow archiving
    </CCheckbox>
    <CMenu modelValue={selected} onModelValueChange={setSelected}
      content={<CMenuOption value="archive" onClick={event => {
        if (!allowed) event.preventDefault();
      }}>{"Archive the report"}</CMenuOption>}>
      <CButton size="sm">{"Report actions"}</CButton>
    </CMenu>
    <output>{"Selection"} {selected === "archive" ? "Archive the report" : "None"}</output>
  </div>;
}
