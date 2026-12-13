import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsCustomNodes() {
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
      <CSteps status={status}>
        <CSteps.Step title="已完成" description="这是描述信息" icon={<CIconHome />} />
        <CSteps.Step title="进行中" description="这是描述信息" icon={<CIconLoading />} />
        <CSteps.Step title="待处理" description="这是描述信息" icon={<CIconThumbUp />} />
      </CSteps>
    </>
  );
}
