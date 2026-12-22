import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimePanelDemo() {
  const [value, setValue] = useState("09:30");
  const [immediate, setImmediate] = useState(false);
  const [confirmations, setConfirmations] = useState(0);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={immediate} onValueChange={(v) => setImmediate(v === true)}>
        Commit without confirmation
      </CCheckbox>
      <CCheckbox checked={hideDisabled} onValueChange={(v) => setHideDisabled(v === true)}>
        Hide disabled hours (00–07)
      </CCheckbox>
      <CCheckbox checked={readOnly} onValueChange={(v) => setReadOnly(v === true)}>
        Read only (including confirmation)
      </CCheckbox>
      <CButton variant="outline" onClick={() => setValue("13:45")}>
        Update externally to 13:45, overwriting unsubmitted draft
      </CButton>
      <CTimePicker
        value={value}
        onValueChange={setValue}
        onConfirm={() => setConfirmations((count) => count + 1)}
        format="HH:mm"
        disableConfirm={immediate}
        hideDisabledOptions={hideDisabled}
        readOnly={readOnly}
        disabledHours={disabledHours}
        renderExtra={() => <p>Use renderExtra for extra footer information. Select a draft and confirm to submit.</p>}
      />
      <span>Valid confirmations: {confirmations}</span>
      <span>Committed value: {value}</span>
      <p>Selection updates the draft. Confirm to update the committed value above.</p>
    </CSpace>
  );
}
