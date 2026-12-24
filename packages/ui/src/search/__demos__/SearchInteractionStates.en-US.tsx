import { useState } from "react";

const inputStyle = { width: "360px", maxWidth: "100%" };

export default function SearchInteractionStates() {
  const [disabled, setDisabled] = useState(false);
  const [readonly, setReadonly] = useState(false);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox
          checked={disabled}
          onValueChange={(checked) => setDisabled(checked === true)}
        >
          disabled
        </CCheckbox>
        <CCheckbox
          checked={readonly}
          onValueChange={(checked) => setReadonly(checked === true)}
        >
          readonly
        </CCheckbox>
      </CSpace>
      <CSearch
        style={inputStyle}
        placeholder="Loading"
        aria-label="Interaction state comparison"
        loading
        disabled={disabled}
        readOnly={readonly}
      />
    </CSpace>
  );
}
