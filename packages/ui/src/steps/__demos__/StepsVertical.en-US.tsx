import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsVertical() {
  const [status, setStatus] = useState<StepStatus>("process");
  const [current, setCurrent] = useState(1);
  return (
    <div>
      <CRadioGroup
        aria-label="Current step status"
        variant="enclosed"
        style={{ marginBottom: 16 }}
        value={status}
        options={statuses}
        onValueChange={(value) => setStatus(value as StepStatus)}
      />
      <div>
        <div>
          <CSteps status={status} orientation="vertical" modelValue={current}>
            <CSteps.Step title="Succeeded" />
            <CSteps.Step title="Processing" />
            <CSteps.Step title="Pending" />
          </CSteps>
        </div>
        <div>
          <div>The content of this step.</div>
          <div>
            <CButton
              disabled={current === 1}
              onClick={() => setCurrent((value) => Math.max(1, value - 1))}
            >
              <CIconLeft /> Back
            </CButton>
            <CButton
              disabled={current === 3}
              onClick={() => setCurrent((value) => Math.min(3, value + 1))}
            >
              Next <CIconRight />
            </CButton>
          </div>
        </div>
      </div>
    </div>
  );
}
