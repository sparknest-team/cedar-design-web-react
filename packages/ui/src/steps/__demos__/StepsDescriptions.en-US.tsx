import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsDescriptions() {
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <>
      <CRadioGroup
        aria-label="Current step status"
        variant="enclosed"
        style={{ marginBottom: 16 }}
        value={status}
        options={statuses}
        onValueChange={(value) => setStatus(value as StepStatus)}
      />
      <CSteps status={status} modelValue={2}>
        <CSteps.Step title="Succeeded" />
        <CSteps.Step title="Processing" />
        <CSteps.Step title="Pending" />
      </CSteps>
      <CDivider />
      <div style={{ lineHeight: "140px", color: "#c9cdd4", textAlign: "center" }}>
        Step 2 Content
      </div>
    </>
  );
}
