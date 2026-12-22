import { useState } from "react";

export default function DatePickerMonthLabels() {
  const [abbreviation, setAbbreviation] = useState(true);

  return (
    <div>
      <CCheckbox checked={abbreviation} onValueChange={(next) => setAbbreviation(next === true)}>Abbreviate months</CCheckbox>
      <CDatePicker type="month" pickerValue="2025-01" abbreviation={abbreviation} disableConfirm={false} />
      <CDateRangePicker type="month" abbreviation={abbreviation} />
    </div>
  );
}
