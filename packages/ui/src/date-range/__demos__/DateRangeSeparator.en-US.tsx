import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeSeparator() {
  const [range, setRange] = useState<CalendarSelection>(["2026-12-10", "2026-12-15"]);
  const [arrow, setArrow] = useState(false);

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={arrow} onValueChange={(checked) => setArrow(checked === true)}>
        Use a custom arrow
      </CCheckbox>
      <CDateRange aria-label="Delivery dates" editMode="direct" clearable value={range} onValueChange={setRange}
        valueFormat="YYYY-MM-DD" format="YYYY-MM-DD" placeholder={["Start date", "End date"]}
        separator=" to " renderSeparator={arrow ? () => <span aria-hidden="true">→</span> : undefined} />
      <output>{JSON.stringify(range)}</output>
    </CSpace>
  );
}
