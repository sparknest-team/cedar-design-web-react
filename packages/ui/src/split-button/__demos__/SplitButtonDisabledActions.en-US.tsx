import { useState } from "react";

export default function SplitButtonDisabledActions() {
  const [actionDisabled, setActionDisabled] = useState(false);
  const [menuDisabled, setMenuDisabled] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [result, setResult] = useState("");
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <CCheckbox checked={actionDisabled} onValueChange={next => setActionDisabled(next === true)}>Disable main action</CCheckbox>
        <CCheckbox checked={menuDisabled} onValueChange={next => setMenuDisabled(next === true)}>Disable menu</CCheckbox>
        <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>Disable both buttons</CCheckbox>
      </CSpace>
      <CSpace align="center" size={12}>
        <CSplitButton disabled={disabled} buttonProps={{ disabled: actionDisabled }}
          triggerButtonProps={{ disabled: menuDisabled, "aria-label": "More save actions" }}
          content={<CMenuOption value="copy">Save a copy</CMenuOption>}
          onClick={() => setResult("Saved")}
          onSelect={() => setResult("Copy saved")}>
          Save
        </CSplitButton>
        <output aria-live="polite">{result}</output>
      </CSpace>
    </CSpace>
  );
}
