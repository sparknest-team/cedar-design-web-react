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
      <p>两个实例独立管理周起始日。可切换顶部语言，模型不随展示语言改变。</p>
      <CDate
        aria-label="周日起始实例"
        type="week"
        value={first}
        onValueChange={setFirst}
        datePickerProps={{ dayStartOfWeek: 0 }}
      />
      <CDate
        aria-label="独立周起始日实例"
        type="week"
        value={second}
        onValueChange={setSecond}
        datePickerProps={{ dayStartOfWeek: monday ? 1 : 2 }}
      />
      <CCheckbox checked={monday} onValueChange={(next) => setMonday(next === true)}>
        第二个实例周一起始（关闭为周二）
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
        aria-label="月份名称模型"
        value={monthModel}
        onValueChange={setMonthModel}
        valueFormat="YYYY MMMM DD"
        format="YYYY MMMM DD"
      />
      <p>月份名称模型（稳定英文协议）：{String(monthModel ?? "")}</p>
    </div>
  );
}
