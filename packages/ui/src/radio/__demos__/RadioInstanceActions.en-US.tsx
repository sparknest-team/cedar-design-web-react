import { useRef, useState } from "react";
import type { RadioInstance, RadioValue } from "@cedar-design/ui-react/radio";

export default function RadioInstanceActions() {
  const automatic = useRef<RadioInstance>(null);
  const [mode, setMode] = useState<RadioValue | null>("manual");

  return <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
    <CRadio ref={automatic} editMode="direct" value="automatic" modelValue={mode} onValueChange={setMode}>{"Automatic dispatch"}</CRadio>
    <CRadio editMode="direct" defaultValue={true} readOnly>{"Read-only confirmation"}</CRadio>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <CButton onClick={() => automatic.current?.select()}>{"Select automatic dispatch"}</CButton>
      <CButton onClick={() => setMode("manual")}>{"Restore manual dispatch"}</CButton>
      <CButton onClick={() => automatic.current?.focus()}>{"Focus automatic dispatch"}</CButton>
      <CButton onPointerDown={event => event.preventDefault()} onClick={() => automatic.current?.blur()}>{"Blur automatic dispatch"}</CButton>
    </div>
    <output>{"Saved mode"} {String(mode)}</output>
  </div>;
}
