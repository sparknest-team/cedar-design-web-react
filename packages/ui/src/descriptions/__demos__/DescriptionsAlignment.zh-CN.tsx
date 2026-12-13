import { useState } from "react";

export default function AlignDeliveryFields() {
  const [align, setAlign] = useState<"left" | "right">("left");
  const [rtl, setRtl] = useState(false);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap align="center" size={12}>
        <span>标签对齐</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="标签对齐"
          value={align}
          options={[{ label: "左对齐", value: "left" }, { label: "右对齐", value: "right" }]}
          onValueChange={next => setAlign(next === "right" ? "right" : "left")}
        />
        <CCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>RTL</CCheckbox>
      </CSpace>
      <CDescriptions dir={rtl ? "rtl" : "ltr"} title="取件点"
        column={1} tableLayout="fixed" bordered align={{ label: align, value: "center" }}
        data={[
          { label: "编号", value: "B12" },
          { label: "楼层", value: "2" },
        ]} />
    </CSpace>
  );
}
