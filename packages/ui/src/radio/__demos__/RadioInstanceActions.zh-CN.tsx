import { useRef, useState } from "react";
import type { RadioInstance, RadioValue } from "@cedar-design/ui-react/radio";

export default function RadioInstanceActions() {
  const automatic = useRef<RadioInstance>(null);
  const [mode, setMode] = useState<RadioValue | null>("manual");

  return <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
    <CRadio ref={automatic} editMode="direct" value="automatic" modelValue={mode} onValueChange={setMode}>{"自动派送"}</CRadio>
    <CRadio editMode="direct" defaultValue={true} readOnly>{"只读确认项"}</CRadio>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <CButton onClick={() => automatic.current?.select()}>{"选中自动派送"}</CButton>
      <CButton onClick={() => setMode("manual")}>{"恢复人工派送"}</CButton>
      <CButton onClick={() => automatic.current?.focus()}>{"聚焦自动派送"}</CButton>
      <CButton onPointerDown={event => event.preventDefault()} onClick={() => automatic.current?.blur()}>{"移除自动派送焦点"}</CButton>
    </div>
    <output>{"已保存模式"} {String(mode)}</output>
  </div>;
}
