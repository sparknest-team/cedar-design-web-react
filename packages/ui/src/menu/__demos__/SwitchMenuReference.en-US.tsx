import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function SwitchMenuReference() {
  const [first, setFirst] = useState<HTMLButtonElement | null>(null);
  const [second, setSecond] = useState<HTMLButtonElement | null>(null);
  const [archived, setArchived] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <button type="button" ref={setFirst}>Current report</button>
        <button type="button" ref={setSecond}>Archived report</button>
        <label><input type="checkbox" checked={archived} onChange={event => setArchived(event.target.checked)} />
          Attach menu to archived report</label>
        <CMenu reference={(archived ? second : first) ?? undefined} options={actions} />
      </div>
    </CConfigProvider>
  );
}
