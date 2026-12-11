import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive", disabled: true },
];

export default function DisabledMenuActions() {
  const [last, setLast] = useState("");
  const [disabled, setDisabled] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <label><input type="checkbox" checked={disabled} onChange={event => setDisabled(event.target.checked)} />
          Disable the menu</label>
        <CMenu disabled={disabled} options={actions} onSelect={(_, option) => setLast(String(option.label))}>
          <CButton disabled={disabled}>File actions</CButton>
        </CMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </CConfigProvider>
  );
}
