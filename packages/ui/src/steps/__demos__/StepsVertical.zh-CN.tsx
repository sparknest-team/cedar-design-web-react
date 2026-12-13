import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsVertical() {
  const [status, setStatus] = useState<StepStatus>("process");
  const [current, setCurrent] = useState(1);
  return (
    <div>
      <CRadioGroup
        aria-label="当前步骤状态"
        variant="enclosed"
        style={{ marginBottom: 16 }}
        value={status}
        options={statuses}
        onValueChange={(value) => setStatus(value as StepStatus)}
      />
      <div>
        <div>
          <CSteps status={status} orientation="vertical" modelValue={current}>
            <CSteps.Step title="已完成" />
            <CSteps.Step title="进行中" />
            <CSteps.Step title="待处理" />
          </CSteps>
        </div>
        <div>
          <div>当前步骤的内容。</div>
          <div>
            <CButton
              disabled={current === 1}
              onClick={() => setCurrent((value) => Math.max(1, value - 1))}
            >
              <CIconLeft /> 上一步
            </CButton>
            <CButton
              disabled={current === 3}
              onClick={() => setCurrent((value) => Math.min(3, value + 1))}
            >
              下一步 <CIconRight />
            </CButton>
          </div>
        </div>
      </div>
    </div>
  );
}
