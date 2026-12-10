import { useState } from "react";
import type { SegmentedValue } from "@cedar-design/ui-react/segmented";

const options = [{ value: 1, label: "数字 1" }, { value: "1", label: "字符串 1" }];

export default function SegmentedTypedValues() {
  const [value, setValue] = useState<SegmentedValue>(1);
  const [submitted, setSubmitted] = useState("");

  return (
    <form onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setSubmitted(String(data.get("reportType") ?? ""));
    }}>
      <CSegmented name="reportType" aria-label="报表类型" value={value} options={options}
        renderLabel={({ data }) => <strong>{String(data.label)}</strong>} onValueChange={setValue} />
      <p>模型值 <output aria-label="模型值">{JSON.stringify(value)}</output></p>
      <CSpace align="center" size={12}>
        <CButton htmlType="submit" size="sm">提交表单</CButton>
        <output aria-label="表单提交值">{submitted}</output>
      </CSpace>
    </form>
  );
}
