import { useState } from "react";

export default function AlignDeliveryFields() {
  const [align, setAlign] = useState<"left" | "right">("left");
  const [rtl, setRtl] = useState(false);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap align="center" size={12}>
        <span>Label alignment</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Label alignment"
          value={align}
          options={[{ label: "Left", value: "left" }, { label: "Right", value: "right" }]}
          onValueChange={next => setAlign(next === "right" ? "right" : "left")}
        />
        <CCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>RTL</CCheckbox>
      </CSpace>
      <CDescriptions dir={rtl ? "rtl" : "ltr"} title="Pickup point"
        column={1} tableLayout="fixed" bordered align={{ label: align, value: "center" }}
        data={[
          { label: "Code", value: "B12" },
          { label: "Floor", value: "2" },
        ]} />
    </CSpace>
  );
}
