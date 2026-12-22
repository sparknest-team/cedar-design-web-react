import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateLocaleIsolation() {
  const [first, setFirst] = useState<CalendarSelection>("2021-01-03");
  const [second, setSecond] = useState<CalendarSelection>("2021-01-03");
  const [monday, setMonday] = useState(true);
  const [monthModel, setMonthModel] = useState<CalendarSelection>("2025 January 15");

  return (
    <div>
      <p>Each calendar sets its own first weekday. Change the page language to compare the display and saved values.</p>
      <CDate
        aria-label="First week calendar"
        type="week"
        value={first}
        onValueChange={setFirst}
        datePickerProps={{ dayStartOfWeek: 0 }}
      />
      <CDate
        aria-label="Second week calendar"
        type="week"
        value={second}
        onValueChange={setSecond}
        datePickerProps={{ dayStartOfWeek: monday ? 1 : 2 }}
      />
      <CCheckbox checked={monday} onValueChange={(next) => setMonday(next === true)}>
        Start the second calendar on Monday (Tuesday when off)
      </CCheckbox>
      <CDatePicker type="week" value={first} onValueChange={setFirst} pickerValue="2021-01-01" dayStartOfWeek={0} />
      <CDatePicker
        type="week"
        value={second}
        onValueChange={setSecond}
        pickerValue="2021-01-01"
        dayStartOfWeek={monday ? 1 : 2}
      />
      <CDate
        aria-label="English month name model"
        value={monthModel}
        onValueChange={setMonthModel}
        valueFormat="YYYY MMMM DD"
        format="YYYY MMMM DD"
      />
      <p>Saved English month name: {String(monthModel ?? "")}</p>
    </div>
  );
}
