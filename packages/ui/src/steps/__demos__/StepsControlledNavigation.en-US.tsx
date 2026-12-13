import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsControlledNavigation() {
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
      <CSteps status={status} changeable modelValue={current} onValueChange={setCurrent}>
        <CSteps.Step title="Succeeded" description="This is a description" />
        <CSteps.Step title="Processing" description="This is a description" />
        <CSteps.Step title="Pending" description="This is a description" />
      </CSteps>
      <div
        style={{
          width: "100%",
          height: 200,
          textAlign: "center",
          background: "var(--color-bg-2)",
          color: "#C2C7CC",
        }}
      >
        <div style={{ lineHeight: "160px" }}>Step{current} Content</div>
        <CSpace size="lg">
          <CButton
            status="secondary"
            disabled={current === 1}
            onClick={() => setCurrent((value) => Math.max(1, value - 1))}
          >
            <CIconLeft /> Back
          </CButton>
          <CButton
            status="primary"
            disabled={current === 3}
            onClick={() => setCurrent((value) => Math.min(3, value + 1))}
          >
            Next <CIconRight />
          </CButton>
        </CSpace>
      </div>
    </div>
  );
}
