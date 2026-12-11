import { useRef, useState } from "react";
import type { CheckboxInstance } from "@cedar-design/ui-react/checkbox";

export default function CheckboxInstanceActions() {
  const checkbox = useRef<CheckboxInstance>(null);
  const [checked, setChecked] = useState(false);
  const [selected, setSelected] = useState<Array<string | number | boolean>>(["email"]);

  return <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
    <CCheckbox ref={checkbox} editMode="direct" checked={checked}
      onValueChange={next => setChecked(next === true)}>{"发送配送回执"}</CCheckbox>
    <CCheckbox editMode="direct" value="sms" checked={selected}
      onValueChange={next => setSelected(Array.isArray(next) ? next : [])}>{"加入短信渠道"}</CCheckbox>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <CButton onClick={() => checkbox.current?.toggle(true)}>{"勾选回执"}</CButton>
      <CButton onClick={() => checkbox.current?.toggle(false)}>{"取消勾选回执"}</CButton>
      <CButton onClick={() => checkbox.current?.focus()}>{"聚焦回执"}</CButton>
      <CButton onPointerDown={event => event.preventDefault()} onClick={() => checkbox.current?.blur()}>{"移除回执焦点"}</CButton>
    </div>
    <output>{"回执"} {JSON.stringify(checked)} · {"渠道"} {JSON.stringify(selected)}</output>
  </div>;
}
