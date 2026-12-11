import { useState } from "react";

export default function DatePickerOptions() {
  const [mode, setMode] = useState("week");
  const [committed, setCommitted] = useState("");
  const [abbreviation, setAbbreviation] = useState(true);
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return <section>
    <label>面板配置
      <select value={mode} onChange={event => { setMode(event.target.value); setCommitted(""); }}>
        <option value="week">周</option>
        <option value="month">月</option>
        <option value="year">年</option>
        <option value="quarter">季度</option>
        <option value="time">带时间</option>
        <option value="limits">日期限制</option>
        <option value="multiple">多选</option>
        <option value="compact">窄屏面板</option>
        <option value="shortcuts">快捷项与日历视口</option>
        <option value="current">当前日期与确认</option>
        <option value="clock">内嵌时间配置</option>
        <option value="footer">自定义面板底部</option>
        <option value="monthLabels">月份缩写</option>
      </select>
    </label>
    {mode === "compact" && <div style={{ width: 320, maxWidth: "100%" }}><CDatePicker showTime defaultValue="2026-12-04 09:00:00" onValueChange={record} /></div>}
    {mode === "shortcuts" && <CDatePicker defaultPickerValue="2026-12-01" previewShortcut shortcuts={[{ label: "交付日", value: "2026-12-18" }]} onValueChange={record} />}
    {mode === "current" && <CDatePicker showCurrent showNowButton disableConfirm={false} showTime defaultValue="2026-12-04 09:00:00" onValueChange={record} />}
    {mode === "clock" && <CDatePicker showTime format="YYYY-MM-DD HH:mm" valueFormat="YYYY-MM-DD HH:mm:ss" defaultValue="2026-12-04 09:00:00" timePickerProps={{ step: { minute: 15 }, use12Hours: true }} onValueChange={record} />}
    {mode === "footer" && <CDatePicker renderExtra={() => <p>日期均为本地日期。</p>} onValueChange={record} />}
    {mode === "monthLabels" && <><label><input type="checkbox" checked={abbreviation} onChange={event => setAbbreviation(event.target.checked)} /> 显示缩写</label>
      <CDatePicker type="month" defaultPickerValue="2026-01" abbreviation={abbreviation} onValueChange={record} /></>}

    {mode === "week" && <CDatePicker type="week" defaultValue="2026-12-04"
      onValueChange={record} />}
    {mode === "month" && <CDatePicker type="month" defaultValue="2026-01"
      onValueChange={record} />}
    {mode === "year" && <CDatePicker type="year" defaultValue="2024"
      onValueChange={record} />}
    {mode === "quarter" && <CDatePicker type="quarter" defaultValue="2026-01"
      onValueChange={record} />}
    {mode === "time" && <CDatePicker showTime disableConfirm={false} defaultValue="2026-12-02 09:30:00"
      onValueChange={record} />}
    {mode === "limits" && <CDatePicker min="2026-12-01" max="2026-12-31" disabledDate={date => date.getDate() % 2 === 0} defaultValue="2026-12-03"
      onValueChange={record} />}
    {mode === "multiple" && <CDatePicker multiple defaultValue={["2026-12-03", "2026-12-11"]}
      onValueChange={record} />}
    <output>已提交值 · {committed}</output>
  </section>;
}
