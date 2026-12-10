import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimePanelDemo() {
  const [time, setTime] = useState("09:30");
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>Commit immediately</CCheckbox>
    <CCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>Hide unavailable hours (00–07)</CCheckbox>
    <CCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>Read-only</CCheckbox>
    <CButton variant="outline" onClick={() => setTime("13:45")}>Set time to 13:45</CButton>
    <CTimePicker value={time} format="HH:mm" onValueChange={setTime}
      disabledHours={disabledHours} hideDisabledOptions={hideDisabled} readOnly={readOnly}
      disableConfirm={immediate} onConfirm={() => setConfirmations(count => count + 1)}
      renderExtra={() => immediate ? null : <p>Choose a time, then confirm to save it.</p>} />
    <output>Committed time · {time}</output>
    <output>Confirmations · {confirmations}</output>
  </div>;
}
