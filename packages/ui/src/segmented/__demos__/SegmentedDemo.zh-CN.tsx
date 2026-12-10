import { useState } from "react";
import type { SegmentedValue } from "@cedar-design/ui-react/segmented";

export default function ReportingPeriod() {
  const [period, setPeriod] = useState<SegmentedValue>("周");
  const [vertical, setVertical] = useState(false);
  const [block, setBlock] = useState(true);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap size={12}>
        <CCheckbox checked={vertical} onValueChange={next => setVertical(next === true)}>
          垂直排列
        </CCheckbox>
        <CCheckbox checked={block} onValueChange={next => setBlock(next === true)}>
          占满宽度
        </CCheckbox>
      </CSpace>
      <CSegmented
        block={block}
        aria-label="报表周期"
        name="period"
        value={period}
        onChange={setPeriod}
        orientation={vertical ? "vertical" : "horizontal"}
        options={["日", "周", "月"]}
      />
    </CSpace>
  );
}
