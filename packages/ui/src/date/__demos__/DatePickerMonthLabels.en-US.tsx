import { useState } from "react";

export default function DatePickerMonthLabels() {
  const [abbreviation, setAbbreviation] = useState(true);

  return (
    <CSpace direction="column" size={16}>
      <CCheckbox checked={abbreviation} onValueChange={(next) => setAbbreviation(next === true)}>Abbreviated month names</CCheckbox>
      <CDatePicker type="month" pickerValue="2025-01" abbreviation={abbreviation} disableConfirm={false} />
      <CDateRangePicker type="month" abbreviation={abbreviation} />
    </CSpace>
  );
}
