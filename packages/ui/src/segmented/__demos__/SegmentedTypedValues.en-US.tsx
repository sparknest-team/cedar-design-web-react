import { useState } from "react";
import type { SegmentedValue } from "@cedar-design/ui-react/segmented";

const options = [{ value: 1, label: "Number 1" }, { value: "1", label: "String 1" }];

export default function SegmentedTypedValues() {
  const [value, setValue] = useState<SegmentedValue>(1);
  const [submitted, setSubmitted] = useState("");

  return (
    <form onSubmit={event => {
      event.preventDefault();
      const data = new FormData(event.currentTarget);
      setSubmitted(String(data.get("reportType") ?? ""));
    }}>
      <CSegmented name="reportType" aria-label="Report type" value={value} options={options}
        renderLabel={({ data }) => <strong>{String(data.label)}</strong>} onValueChange={setValue} />
      <p>Model value <output aria-label="Model value">{JSON.stringify(value)}</output></p>
      <CSpace align="center" size={12}>
        <CButton htmlType="submit" size="sm">Submit form</CButton>
        <output aria-label="Submitted value">{submitted}</output>
      </CSpace>
    </form>
  );
}
