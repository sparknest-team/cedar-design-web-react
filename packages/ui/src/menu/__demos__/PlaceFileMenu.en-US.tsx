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
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Menu side"
          value={placement}
          options={[
            { label: "Bottom start", value: "bottom-start" },
            { label: "Top start", value: "top-start" },
            { label: "Right start", value: "right-start" },
          ]}
          onValueChange={next => {
            if (next === "bottom-start" || next === "top-start" || next === "right-start") setPlacement(next);
          }}
        />
        <CMenu placement={placement} options={actions}>
          <CButton>File actions</CButton>
        </CMenu>
      </div>
    </CConfigProvider>
  );
}
