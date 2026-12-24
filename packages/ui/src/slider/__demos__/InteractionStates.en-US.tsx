import { useState } from "react";
import type { SliderModelValue } from "@cedar-design/ui-react/slider";

export default function InteractionStates() {
  const [value, setValue] = useState<SliderModelValue>(30);
  const [disabled, setDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox checked={disabled} onValueChange={(next) => setDisabled(next === true)}>
          disabled
        </CCheckbox>
        <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>
          readonly
        </CCheckbox>
      </CSpace>
      <CSlider aria-label="Interaction state" value={value} onValueChange={setValue} disabled={disabled} readOnly={readOnly} />
    </CSpace>
  );
}
