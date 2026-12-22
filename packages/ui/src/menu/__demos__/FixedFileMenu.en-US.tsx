import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function FixedFileMenu() {
  const [fixed, setFixed] = useState(true);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ maxHeight: 150, overflow: "auto", padding: 12 }}>
        <CCheckbox checked={fixed} onValueChange={checked => setFixed(checked === true)}>
          Fixed positioning
        </CCheckbox>
        <p>Scroll the list and check that the menu follows the file button.</p>
        <CMenu strategy={fixed ? "fixed" : "absolute"} updateAtScroll options={actions}>
          <CButton>Quarterly reports</CButton>
        </CMenu>
        <p>Files are archived in the quarterly reports folder.</p>
      </div>
    </CConfigProvider>
  );
}
