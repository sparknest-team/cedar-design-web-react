import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

export default function StepsControlledNavigation() {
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
      <CSteps status={status} changeable modelValue={current} onValueChange={setCurrent}>
        <CSteps.Step title="已完成" description="这是描述信息" />
        <CSteps.Step title="进行中" description="这是描述信息" />
        <CSteps.Step title="待处理" description="这是描述信息" />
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
        <div style={{ lineHeight: "160px" }}>第 {current} 步内容</div>
        <CSpace size="lg">
          <CButton
            status="secondary"
            disabled={current === 1}
            onClick={() => setCurrent((value) => Math.max(1, value - 1))}
          >
            <CIconLeft /> 上一步
          </CButton>
          <CButton
            status="primary"
            disabled={current === 3}
            onClick={() => setCurrent((value) => Math.min(3, value + 1))}
          >
            下一步 <CIconRight />
          </CButton>
        </CSpace>
      </div>
    </div>
  );
}
