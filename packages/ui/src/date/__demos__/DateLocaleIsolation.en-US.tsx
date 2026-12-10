import { useState } from "react";
import { cedarEnUS, cedarZhCN } from "@cedar-design/ui-react/locale";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateLocaleIsolation() {
  const [first, setFirst] = useState<CalendarSelection>("2021-01-03");
  const [second, setSecond] = useState<CalendarSelection>("2021-01-03");
  const [monday, setMonday] = useState(true);
  const [alternateLocale, setAlternateLocale] = useState(false);
  const [month, setMonth] = useState<CalendarSelection>("2025 January 15");
  const secondStart = monday ? 1 : 2;

  return (
    <CSpace direction="column" size={12}>
      <p>Each instance keeps its own first day of the week. Changing the display language preserves the saved English month model.</p>
      <CDate type="week" aria-label="Week starting on Sunday" value={first} onValueChange={setFirst}
        editMode="direct" datePickerProps={{ dayStartOfWeek: 0 }} />
      <CDate type="week" aria-label="Week with an independent first day" value={second} onValueChange={setSecond}
        editMode="direct" datePickerProps={{ dayStartOfWeek: secondStart }} />
      <CCheckbox checked={monday} onValueChange={(next) => setMonday(next === true)}>
        Start the second instance on Monday (unchecked uses Tuesday)
      </CCheckbox>
      <CSpace wrap align="flex-start" size={16}>
        <CDatePicker type="week" value={first} onValueChange={setFirst}
          pickerValue="2021-01-01" dayStartOfWeek={0} showNowButton={false} />
        <CDatePicker type="week" value={second} onValueChange={setSecond}
          pickerValue="2021-01-01" dayStartOfWeek={secondStart} showNowButton={false} />
      </CSpace>
      <CCheckbox checked={alternateLocale} onValueChange={(next) => setAlternateLocale(next === true)}>
        Show month names in Chinese
      </CCheckbox>
      <CConfigProvider locale={alternateLocale ? cedarZhCN : cedarEnUS}>
        <CDate aria-label="Local month name and date model" value={month} onValueChange={setMonth} editMode="direct"
          inputEditable format="YYYY MMMM DD" valueFormat="YYYY MMMM DD" />
      </CConfigProvider>
      <p>Month-name model (stable English protocol): <output>{String(month ?? "")}</output></p>
    </CSpace>
  );
}
