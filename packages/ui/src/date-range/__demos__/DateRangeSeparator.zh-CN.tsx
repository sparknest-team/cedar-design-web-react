import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeSeparator() {
  const [range, setRange] = useState<CalendarSelection>(["2026-12-10", "2026-12-15"]);
  const [arrow, setArrow] = useState(false);

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={arrow} onValueChange={(checked) => setArrow(checked === true)}>
        使用自定义箭头
      </CCheckbox>
      <CDateRange aria-label="配送日期" editMode="direct" clearable value={range} onValueChange={setRange}
        valueFormat="YYYY-MM-DD" format="YYYY-MM-DD" placeholder={["起始日期", "结束日期"]}
        separator=" 至 " renderSeparator={arrow ? () => <span aria-hidden="true">→</span> : undefined} />
      <output>{JSON.stringify(range)}</output>
    </CSpace>
  );
}
