import { useState } from "react";
import type { SegmentedValue } from "@cedar-design/ui-react/segmented";

export default function ReportingPeriod() {
  const [period, setPeriod] = useState<SegmentedValue>("Week");
  const [vertical, setVertical] = useState(false);
  const [block, setBlock] = useState(true);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap size={12}>
        <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>
          Stack options vertically
        </CCheckbox>
        <CCheckbox checked={block} onValueChange={next => setBlock(next === true)}>
          Fill available width
        </CCheckbox>
      </CSpace>
      <CSegmented
        block={block}
        aria-label="Reporting period"
        name="period"
        value={period}
        onChange={setPeriod}
        orientation={vertical ? "vertical" : "horizontal"}
        options={["Day", "Week", "Month"]}
      />
    </CSpace>
  );
}
