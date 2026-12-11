import { useRef, useState } from "react";
import type { SwitchInstance } from "@cedar-design/ui-react/switch";

export default function SwitchEventSequence() {
  const control = useRef<SwitchInstance>(null);
  const [value, setValue] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [events, setEvents] = useState<string[]>([]);
  function record(next: string) {
    setEvents(current => [...current.slice(-7), next]);
  }

  return <div style={{ display: "grid", gap: 10, maxWidth: 400 }}>
    <CCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>只读</CCheckbox>
    <div>
      <CSwitch ref={control} editMode="direct" size="md" aria-label="配送通知" readOnly={readOnly} value={value}
        onFocus={() => record("聚焦")} onBlur={() => record("失焦")} onClick={() => record("点击")}
        onValueChange={next => {
          setValue(next === true);
          record("更新：" + String(next));
        }}
        onChange={next => record("变化：" + String(next))} />
    </div>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <CButton onClick={() => control.current?.focus()}>{"聚焦开关"}</CButton>
      <CButton onPointerDown={event => event.preventDefault()} onClick={() => control.current?.blur()}>{"移除开关焦点"}</CButton>
      <CButton onClick={() => setEvents([])}>{"清除日志"}</CButton>
    </div>
    <output>{events.length ? events.join(" → ") : "暂无事件"}</output>
  </div>;
}
