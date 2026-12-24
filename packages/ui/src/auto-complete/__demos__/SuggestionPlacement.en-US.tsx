import { useState } from "react";
import type { AutoCompleteTriggerOptions } from "@cedar-design/ui-react/auto-complete";

const options = [
  { value: "USER_A", label: "Apple" },
  { value: "USER_B", label: "Banana" },
];
const triggerOptions: AutoCompleteTriggerOptions = {
  placement: "top-start",
  popupOffset: 8,
  popupContainer: false,
};

export default function SuggestionPlacement() {
  const [disabled, setDisabled] = useState(false);
  return (
    <CSpace direction="column" block>
      <CButton onClick={() => setDisabled(!disabled)}>
        {disabled ? "Enable input" : "Disable input"}
      </CButton>
      <CAutoComplete
        editMode="direct"
        disabled={disabled}
        shouldOpen={() => true}
        options={options}
        triggerProps={triggerOptions}
        aria-label="Popup placement"
      />
      <p role="status">
        Top level disabled: {String(disabled)}; Focus the input to see
        suggestions open upwards.
      </p>
    </CSpace>
  );
}
