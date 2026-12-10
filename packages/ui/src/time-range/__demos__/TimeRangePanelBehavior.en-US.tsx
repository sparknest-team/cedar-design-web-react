import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimeRangePanelBehavior() {
  const [value, setValue] = useState(["09:30", "18:00"]);
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={immediate} onValueChange={(next) => setImmediate(next === true)}>Skip confirmation and commit on selection</CCheckbox>
      <CCheckbox checked={hideDisabled} onValueChange={(next) => setHideDisabled(next === true)}>Hide disabled hours (00–07)</CCheckbox>
      <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>Read-only (draft cannot be committed)</CCheckbox>
      <CButton variant="outline" onClick={() => setValue(["11:00", "20:00"])}>Replace model externally</CButton>
      <CTimeRangePicker
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        disableConfirm={immediate}
        readOnly={readOnly}
        hideDisabledOptions={hideDisabled}
        disabledHours={disabledHours}
        onConfirm={() => setConfirmations((count) => count + 1)}
        renderExtra={() => (immediate ? null : <p>Select a draft range, then confirm to save.</p>)}
      />
      <span>Confirmations: <output>{confirmations}</output></span>
      <span>Committed range: <output>{value.join(" – ")}</output></span>
      <p>Selections update the draft first; the committed value updates only after confirmation.</p>
    </CSpace>
  );
}
