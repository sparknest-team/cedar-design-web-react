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
      <p>两个实例独立管理周起始日。切换展示语言时，月份名称模型仍保持稳定英文协议。</p>
      <CDate type="week" aria-label="从星期日开始的周" value={first} onValueChange={setFirst}
        editMode="direct" datePickerProps={{ dayStartOfWeek: 0 }} />
      <CDate type="week" aria-label="独立设置周起始日" value={second} onValueChange={setSecond}
        editMode="direct" datePickerProps={{ dayStartOfWeek: secondStart }} />
      <CCheckbox checked={monday} onValueChange={(next) => setMonday(next === true)}>
        第二个实例周一起始（关闭为周二）
      </CCheckbox>
      <CSpace wrap align="flex-start" size={16}>
        <CDatePicker type="week" value={first} onValueChange={setFirst}
          pickerValue="2021-01-01" dayStartOfWeek={0} showNowButton={false} />
        <CDatePicker type="week" value={second} onValueChange={setSecond}
          pickerValue="2021-01-01" dayStartOfWeek={secondStart} showNowButton={false} />
      </CSpace>
      <CCheckbox checked={alternateLocale} onValueChange={(next) => setAlternateLocale(next === true)}>
        用英文显示月份
      </CCheckbox>
      <CConfigProvider locale={alternateLocale ? cedarEnUS : cedarZhCN}>
        <CDate aria-label="日期模型与本地月份" value={month} onValueChange={setMonth} editMode="direct"
          inputEditable format="YYYY MMMM DD" valueFormat="YYYY MMMM DD" />
      </CConfigProvider>
      <p>月份名称模型（稳定英文协议）：<output>{String(month ?? "")}</output></p>
    </CSpace>
  );
}
