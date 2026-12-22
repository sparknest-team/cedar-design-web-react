import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function SwitchMenuReference() {
  const [first, setFirst] = useState<HTMLElement | null>(null);
  const [second, setSecond] = useState<HTMLElement | null>(null);
  const [archived, setArchived] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <CButton size="sm" ref={setFirst}>Current report</CButton>
        <CButton size="sm" ref={setSecond}>Archived report</CButton>
        <CCheckbox checked={archived} onValueChange={checked => setArchived(checked === true)}>
          Attach menu to archived report
        </CCheckbox>
        <CMenu reference={(archived ? second : first) ?? undefined} options={actions} />
      </div>
    </CConfigProvider>
  );
}
