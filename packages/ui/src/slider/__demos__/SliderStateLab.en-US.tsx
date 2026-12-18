import { useRef, useState } from "react";
import type { SliderInstance, SliderModelValue } from "@cedar-design/ui-react/slider";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function SliderStateLab() {
  const slider = useRef<SliderInstance>(null);
  const [score, setScore] = useState<SliderModelValue>([25, 75]);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [reading, setReading] = useState(false);
  const [invalid, setInvalid] = useState(false);
  const [deferred, setDeferred] = useState(false);
  const [reject, setReject] = useState(false);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div style={{ display: "grid", gap: 12 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disabled</CCheckbox>
          <CCheckbox checked={readOnly} onValueChange={next => setReadOnly(next === true)}>Read-only</CCheckbox>
          <CCheckbox checked={reading} onValueChange={next => setReading(next === true)}>Reading</CCheckbox>
          <CCheckbox checked={invalid} onValueChange={next => setInvalid(next === true)}>Error style</CCheckbox>
          <CCheckbox checked={deferred} onValueChange={next => setDeferred(next === true)}>Edit in a popup</CCheckbox>
          <CCheckbox checked={reject} onValueChange={next => setReject(next === true)}>Reject saves</CCheckbox>
        </div>
        <CButton onClick={() => slider.current?.focus(1)}>Focus upper limit</CButton>
        <CSlider ref={slider} range showInput step={5} ariaLabel={["Minimum score", "Maximum score"]}
          value={score} onValueChange={setScore} disabled={disabled} readOnly={readOnly} readPretty={reading}
          status={invalid ? "danger" : undefined} editMode={deferred ? "click" : "direct"} beforeCommit={() => !reject}
          clearable emptyValue={null} emptyText="Unset" />
        <output aria-live="polite">Saved range: {score === null ? "—" : String(score)}</output>
      </div>
    </CConfigProvider>
  );
}
