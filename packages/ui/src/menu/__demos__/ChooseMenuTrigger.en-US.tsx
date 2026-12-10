import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function ChooseMenuTrigger() {
  const [trigger, setTrigger] = useState<"click" | "hover" | "focus">("click");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <label>Trigger
          <select value={trigger} onChange={event => setTrigger(event.target.value as typeof trigger)}>
            <option value="click">Click</option>
            <option value="hover">Hover</option>
            <option value="focus">Focus</option>
          </select>
        </label>
        <CMenu key={trigger} trigger={trigger} options={actions}>
          <CButton>File actions</CButton>
        </CMenu>
      </div>
    </CConfigProvider>
  );
}
