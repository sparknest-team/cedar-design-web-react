import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsWithoutLines() {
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
      <CSteps status={status} modelValue={2} showLine={false}>
        <CSteps.Step title="Succeeded" description="This is a description" />
        <CSteps.Step title="Processing" description="This is a description" />
        <CSteps.Step title="Pending" description="This is a description" />
      </CSteps>
    </>
  );
}
