import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function ContextFileActions() {
  const [last, setLast] = useState("");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CMenu trigger="contextMenu" alignPoint options={actions}
          onSelect={(_, option) => setLast(String(option.label))}>
          <CButton>Right-click for file actions</CButton>
        </CMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </CConfigProvider>
  );
}
