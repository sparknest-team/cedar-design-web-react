import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsDescriptions() {
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <>
      <CRadioGroup
        aria-label="当前步骤状态"
        variant="enclosed"
        style={{ marginBottom: 16 }}
        value={status}
        options={statuses}
        onValueChange={(value) => setStatus(value as StepStatus)}
      />
      <CSteps status={status} modelValue={2}>
        <CSteps.Step title="已完成" />
        <CSteps.Step title="进行中" />
        <CSteps.Step title="待处理" />
      </CSteps>
      <CDivider />
      <div style={{ lineHeight: "140px", color: "#c9cdd4", textAlign: "center" }}>第 2 步内容</div>
    </>
  );
}
