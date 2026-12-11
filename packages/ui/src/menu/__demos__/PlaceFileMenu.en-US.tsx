import { useState } from "react";
import type { MenuPlacement } from "@cedar-design/ui-react/menu";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function PlaceFileMenu() {
  const [placement, setPlacement] = useState<MenuPlacement>("bottom-start");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center" }}>
        <label>Menu side
          <select value={placement} onChange={event => setPlacement(event.target.value as MenuPlacement)}>
            <option value="bottom-start">Bottom start</option>
            <option value="top-start">Top start</option>
            <option value="right-start">Right start</option>
          </select>
        </label>
        <CMenu placement={placement} options={actions}>
          <CButton>File actions</CButton>
        </CMenu>
      </div>
    </CConfigProvider>
  );
}
