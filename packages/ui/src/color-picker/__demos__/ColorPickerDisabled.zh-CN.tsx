import { useState } from "react";

export default function ColorPickerDisabled() {
  const [disabled, setDisabled] = useState(true);

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={disabled} onValueChange={next => setDisabled(next === true)}>
        禁用颜色编辑
      </CCheckbox>
      <CColorPicker aria-label="禁用颜色触发器" hideTrigger={false}
        defaultValue="#3C7EFF" disabled={disabled} showText />
      <CColorPicker aria-label="行内颜色面板"
        defaultValue="#3C7EFF" disabled={disabled} showPreset presetColors={["#00B42A", "#FF7D00"]} />
    </CSpace>
  );
}
