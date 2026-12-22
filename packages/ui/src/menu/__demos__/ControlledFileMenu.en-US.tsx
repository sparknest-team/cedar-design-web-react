import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const actions = [
  { value: "copy", label: "Copy link" },
  { value: "archive", label: "Archive" },
];

export default function ControlledFileMenu() {
  const [open, setOpen] = useState(false);
  const [keepOpen, setKeepOpen] = useState(false);
  const [escapeCount, setEscapeCount] = useState(0);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 8 }}>
        <CCheckbox checked={keepOpen} onValueChange={checked => setKeepOpen(checked === true)}>
          Keep the menu open
        </CCheckbox>
        <CMenu open={open} onOpenChange={next => { if (next || !keepOpen) setOpen(next); }}
          onKeyEscape={() => setEscapeCount(count => count + 1)} options={actions}>
          <CButton>File actions</CButton>
        </CMenu>
        <output aria-live="polite">Escape requests: {escapeCount}</output>
      </div>
    </CConfigProvider>
  );
}
