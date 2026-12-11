import { useRef, useState } from "react";
import type { SplitButtonInstance } from "@cedar-design/ui-react/split-button";

export default function SplitButtonRetainedOpen() {
  const api = useRef<SplitButtonInstance>(null);
  const [locked, setLocked] = useState(true);
  const [saved, setSaved] = useState<(() => void) | null>(null);
  const [result, setResult] = useState("");

  function remember() {
    const open = api.current?.open;
    if (open) setSaved(() => open);
  }

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={locked} onValueChange={next => setLocked(next === true)}>Disable export menu</CCheckbox>
        <CButton size="sm" onClick={remember}>Remember open command</CButton>
        <CButton size="sm" disabled={!saved} onClick={() => saved?.()}>Run saved command</CButton>
      </CSpace>
      <CSplitButton ref={api} triggerButtonProps={{ disabled: locked, "aria-label": "Other export options" }}
        content={<CMenuOption value="csv">CSV</CMenuOption>}
        onClick={() => setResult("Default export selected")} onSelect={() => setResult("CSV selected")}>
        Export
      </CSplitButton>
      <p role="status" style={{ margin: 0 }}>{result}</p>
    </CSpace>
  );
}
