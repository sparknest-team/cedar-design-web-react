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
    <CSpace direction="column">
      <p>范围字段：点击右侧输入可从结束端选择；Tab 切换两端不提交，回车或离开整个字段再提交。</p>
      <span>禁用字段</span>
      <CSwitch aria-label="禁用字段" value={disabled} onChange={(next) => setDisabled(next === true)} />
      <CDate aria-label="日期" value={date} onChange={setDate} disabled={disabled} clearable placeholder="日期" />
      <CDateRange value={dateRange} onChange={setDateRange} disabled={disabled} clearable placeholder={["开始日期", "结束日期"]} />
      <CTime aria-label="时间" value={time} onChange={setTime} disabled={disabled} clearable placeholder="时间" />
      <CTimeRange value={timeRange} onChange={setTimeRange} disabled={disabled} clearable showNextDay placeholder={["开始时间", "结束时间"]} />
      <p>日期：{typeof date === "string" && date ? date : "未选择"}；日期范围：{JSON.stringify(dateRange)}</p>
      <p>时间：{typeof time === "string" && time ? time : "未选择"}；时间范围：{JSON.stringify(timeRange)}</p>
    </CSpace>
  );
}
