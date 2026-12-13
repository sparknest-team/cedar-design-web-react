import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

const types = ["default", "arrow", "dot", "navigation"] as const;

export default function StepsDemo() {
  const [current, setCurrent] = useState(2);
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <section>
      <CFormItem layout="vertical" size="sm" label="Current step">
        <CRadioGroup
          aria-label="Current step"
          value={current}
          variant="enclosed"
          size="sm"
          options={[1, 2, 3].map((value) => ({ label: String(value), value }))}
          onValueChange={(value) => setCurrent(Number(value))}
        />
      </CFormItem>
      <CFormItem layout="vertical" size="sm" label="Status">
        <CRadioGroup
          aria-label="Status"
          options={statuses}
          value={status}
          onValueChange={(value) => setStatus(value as StepStatus)}
        />
      </CFormItem>
      <p>Click a step or choose a number to compare four appearances at the same progress.</p>
      {types.map((type) => (
        <section key={type} data-step-type={type}>
          <p>
            <code
              style={{
                fontFamily:
                  'ui-monospace, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
                fontSize: "0.875em",
                padding: "3px 6px",
                borderRadius: 4,
                backgroundColor: "rgba(142, 150, 170, 0.14)",
                color: "inherit",
              }}
            >
              {type}
            </code>
          </p>
          <CSteps
            modelValue={current}
            onValueChange={setCurrent}
            type={type}
            status={status}
            changeable
          >
            <CSteps.Step title="Submit" description="Details" />
            <CSteps.Step title="Review" description="Review" />
            <CSteps.Step title="Done" description="Complete" />
          </CSteps>
        </section>
      ))}
    </section>
  );
}
