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
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Trigger"
          value={trigger}
          options={[
            { label: "Click", value: "click" },
            { label: "Hover", value: "hover" },
            { label: "Focus", value: "focus" },
          ]}
          onValueChange={next => {
            if (next === "click" || next === "hover" || next === "focus") setTrigger(next);
          }}
        />
        <CMenu key={trigger} trigger={trigger} options={actions}>
          <CButton>File actions</CButton>
        </CMenu>
      </div>
    </CConfigProvider>
  );
}
