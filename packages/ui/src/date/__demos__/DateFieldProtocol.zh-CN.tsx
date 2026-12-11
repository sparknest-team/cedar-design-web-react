import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];
type TimeValue = string | number | Date | null | undefined;
type TimeRangeValue = (string | number | Date | undefined)[] | null | undefined;

export default function DateFieldProtocol() {
  const [disabled, setDisabled] = useState(false);
  const [date, setDate] = useState<CalendarSelection>("2026-09-22");
  const [dateRange, setDateRange] = useState<CalendarSelection>(["2026-09-22", "2026-09-24"]);
  const [time, setTime] = useState<TimeValue>("09:00:00");
  const [timeRange, setTimeRange] = useState<TimeRangeValue>(["23:00:00", "01:00:00"]);

  return (
    <CSpace direction="column" size={12}>
      <p>范围字段：点击右侧输入可从结束端选择；Tab 切换两端不提交，回车或离开整个字段再提交。</p>
      <CSpace align="center">
        <span>禁用字段</span>
        <CSwitch aria-label="禁用字段" value={disabled} onValueChange={(next) => setDisabled(next === true)} />
      </CSpace>
      <CDate aria-label="日期" value={date} onValueChange={setDate} disabled={disabled} clearable placeholder="日期" />
      <CDateRange value={dateRange} onValueChange={setDateRange} disabled={disabled} clearable placeholder={["开始日期", "结束日期"]} />
      <CTime aria-label="时间" value={time} onValueChange={setTime} disabled={disabled} clearable placeholder="时间" />
      <CTimeRange value={timeRange} onValueChange={setTimeRange} disabled={disabled} clearable showNextDay placeholder={["开始时间", "结束时间"]} />
      <p>日期：{typeof date === "string" && date ? date : "未选择"}；日期范围：{JSON.stringify(dateRange)}</p>
      <p>时间：{typeof time === "string" && time ? time : "未选择"}；时间范围：{JSON.stringify(timeRange)}</p>
    </CSpace>
  );
}
