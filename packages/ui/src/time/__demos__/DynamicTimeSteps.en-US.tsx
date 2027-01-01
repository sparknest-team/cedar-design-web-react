import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function DynamicTimeSteps() {
  const [value, setValue] = useState<TimeModelValue>("09:30:00");
  const [coarse, setCoarse] = useState(false);
  const [fiveHours, setFiveHours] = useState(false);
  const [blockAfternoon, setBlockAfternoon] = useState(false);
  const [accept, setAccept] = useState(true);
  const [proposals, setProposals] = useState(0);

  const disabledHours = () => (blockAfternoon ? [15] : []);
  const step = {
    hour: fiveHours ? 5 : 1,
    minute: coarse ? 30 : 15,
    second: 10,
  };

  function update(next: TimeModelValue) {
    setProposals((count) => count + 1);
    if (accept) setValue(next);
  }

  return (
    <CSpace className="time-step-demo" direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={fiveHours} onChange={(next) => setFiveHours(next === true)}>
        12-hour display + 5-hour step
      </CCheckbox>
      <CCheckbox checked={coarse} onChange={(next) => setCoarse(next === true)}>
        Switch to 30-minute step
      </CCheckbox>
      <CCheckbox checked={blockAfternoon} onChange={(next) => setBlockAfternoon(next === true)}>
        Disable 15:00 (03 PM)
      </CCheckbox>
      <CCheckbox checked={accept} onChange={(next) => setAccept(next === true)}>
        Parent accepts updates
      </CCheckbox>
      <p>Confirmation validates against the current step. Changing the rule preserves the submitted value.</p>
      <CTime
        aria-label="Select time"
        value={value}
        format="HH:mm:ss"
        use12Hours={fiveHours}
        step={step}
        disabledHours={disabledHours}
        style={{ width: "100%", maxWidth: 360 }}
        onChange={update}
      />
      <span>{String(value ?? "")}</span>
      <span role="status">Proposed changes: {proposals}</span>
    </CSpace>
  );
}
