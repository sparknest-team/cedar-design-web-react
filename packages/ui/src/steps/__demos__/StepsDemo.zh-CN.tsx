import { useState } from "react";
import type { StepStatus } from "@cedar-design/ui-react/steps";

const statuses: StepStatus[] = ["wait", "process", "finish", "error"];

const types = ["default", "arrow", "dot", "navigation"] as const;

export default function StepsDemo() {
  const [current, setCurrent] = useState(2);
  const [status, setStatus] = useState<StepStatus>("process");
  return (
    <section>
      <CFormItem layout="vertical" size="sm" label="当前步骤">
        <CRadioGroup
          aria-label="当前步骤"
          value={current}
          variant="enclosed"
          size="sm"
          options={[1, 2, 3].map((value) => ({ label: String(value), value }))}
          onValueChange={(value) => setCurrent(Number(value))}
        />
      </CFormItem>
      <CFormItem layout="vertical" size="sm" label="状态">
        <CRadioGroup
          aria-label="步骤状态"
          options={statuses}
          value={status}
          onValueChange={(value) => setStatus(value as StepStatus)}
        />
      </CFormItem>
      <p>点击步骤或选择序号，对比同一进度的四种外观。</p>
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
            <CSteps.Step title="提交" description="提交信息" />
            <CSteps.Step title="审核" description="审核信息" />
            <CSteps.Step title="完成" description="完成信息" />
          </CSteps>
        </section>
      ))}
    </section>
  );
}
