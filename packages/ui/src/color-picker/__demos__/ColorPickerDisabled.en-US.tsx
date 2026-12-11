import { useState } from "react";

export default function ColorPickerDisabled() {
  const [disabled, setDisabled] = useState(true);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>
        Disable color editing
      </CCheckbox>
      <CColorPicker aria-label="Disabled color trigger" hideTrigger={false}
        defaultValue="#3C7EFF" disabled={disabled} showText />
      <CColorPicker aria-label="Inline color panel"
        defaultValue="#3C7EFF" disabled={disabled} showPreset presetColors={["#00B42A", "#FF7D00"]} />
    </CSpace>
  );
}
