import { useState } from "react";

const stages = ["Intake", "Review", "Packing", "Delivery"];

export default function WorkflowDirection() {
  const [from, setFrom] = useState<"start" | "end">("end");
  const [rtl, setRtl] = useState(false);
  const [keepAll, setKeepAll] = useState(false);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap align="center" size={12}>
        <span>Collapse from</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Collapse from"
          value={from}
          options={[{ label: "End", value: "end" }, { label: "Start", value: "start" }]}
          onValueChange={next => setFrom(next === "start" ? "start" : "end")}
        />
        <CCheckbox checked={rtl} onValueChange={next => setRtl(next === true)}>RTL</CCheckbox>
        <CCheckbox checked={keepAll} onValueChange={next => setKeepAll(next === true)}>Keep every stage</CCheckbox>
      </CSpace>
      <COverflowList dir={rtl ? "rtl" : "ltr"} from={from} min={keepAll ? stages.length : 1} margin={8}
        style={{ width: 230, maxWidth: "100%" }}>
        {stages.map(stage => <CTag key={stage} style={{ width: 90, justifyContent: "center" }}>{stage}</CTag>)}
      </COverflowList>
    </CSpace>
  );
}
