import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateStringValues() {
  const [date, setDate] = useState<CalendarSelection>("2026-09-10");
  const [month, setMonth] = useState<CalendarSelection>("2026-09");
  const [range, setRange] = useState<CalendarSelection>(["09-10", "10-10"]);

  return (
    <CSpace direction="column" size={12}>
      <CDate aria-label="年月日字符串" value={date} onValueChange={setDate} format="YYYY-MM-DD" valueFormat="YYYY-MM-DD" />
      <p>日期字符串：{JSON.stringify(date)}</p>
      <CDate aria-label="年月字符串" type="month" value={month} onValueChange={setMonth} format="YYYY-MM" valueFormat="YYYY-MM" />
      <p>月份字符串：{JSON.stringify(month)}</p>
      <CDateRange value={range} onValueChange={setRange} format="MM-DD" valueFormat="MM-DD" placeholder={["开始月日", "结束月日"]} />
      <p>月日数组：{JSON.stringify(range)}</p>
    </CSpace>
  );
}
