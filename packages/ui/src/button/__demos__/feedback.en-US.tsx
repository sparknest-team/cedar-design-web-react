import { useState } from "react";

export default function ButtonFeedback() {
  const [ripple, setRipple] = useState(true);
  const [elevation, setElevation] = useState(0);

  return (
    <CSpace direction="column" size={16}>
      <CSpace wrap>
        <CCheckbox
          checked={ripple}
          onValueChange={(next) => setRipple(next === true)}
        >
          Ripple
        </CCheckbox>
        <label>
          Elevation
          <CInputNumber
            value={elevation}
            onValueChange={(n) => setElevation(typeof n === "number" ? n : 0)}
            min={0}
            max={24}
            aria-label="Button elevation"
          />
        </label>
      </CSpace>
      <CButton variant="default" ripple={ripple} elevation={elevation}>
        Click to compare feedback
      </CButton>
    </CSpace>
  );
}
