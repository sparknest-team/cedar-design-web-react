import { useState } from "react";

const timeOptions = { step: { minute: 15 }, hideDisabledOptions: true };

export default function DatePickerTimePresentation() {
  const [use12Hours, setUse12Hours] = useState(true);

  return (
    <CSpace direction="column" size={12}>
      <CCheckbox checked={use12Hours} onValueChange={(next) => setUse12Hours(next === true)}>12-hour clock</CCheckbox>
      <CDatePicker
        value="2025-01-05 13:30"
        showTime
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        timePickerProps={{ ...timeOptions, use12Hours }}
      />
    </CSpace>
  );
}
