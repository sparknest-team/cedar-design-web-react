import { useState } from "react";

export default function DatePickerOptions() {
  const [mode, setMode] = useState("week");
  const [committed, setCommitted] = useState("");
  const [abbreviation, setAbbreviation] = useState(true);
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return <section>
    <label>Panel options
      <select value={mode} onChange={event => { setMode(event.target.value); setCommitted(""); }}>
        <option value="week">Week</option>
        <option value="month">Month</option>
        <option value="year">Year</option>
        <option value="quarter">Quarter</option>
        <option value="time">Include time</option>
        <option value="limits">Date limits</option>
        <option value="multiple">Multiple dates</option>
        <option value="compact">Narrow panel</option>
        <option value="shortcuts">Shortcuts and calendar viewport</option>
        <option value="current">Current date and confirmation</option>
        <option value="clock">Embedded time options</option>
        <option value="footer">Custom panel footer</option>
        <option value="monthLabels">Month abbreviations</option>
      </select>
    </label>
    {mode === "compact" && <div style={{ width: 320, maxWidth: "100%" }}><CDatePicker showTime defaultValue="2026-12-04 09:00:00" onValueChange={record} /></div>}
    {mode === "shortcuts" && <CDatePicker defaultPickerValue="2026-12-01" previewShortcut shortcuts={[{ label: "Delivery day", value: "2026-12-18" }]} onValueChange={record} />}
    {mode === "current" && <CDatePicker showCurrent showNowButton disableConfirm={false} showTime defaultValue="2026-12-04 09:00:00" onValueChange={record} />}
    {mode === "clock" && <CDatePicker showTime format="YYYY-MM-DD HH:mm" valueFormat="YYYY-MM-DD HH:mm:ss" defaultValue="2026-12-04 09:00:00" timePickerProps={{ step: { minute: 15 }, use12Hours: true }} onValueChange={record} />}
    {mode === "footer" && <CDatePicker renderExtra={() => <p>Dates are shown in local time.</p>} onValueChange={record} />}
    {mode === "monthLabels" && <><label><input type="checkbox" checked={abbreviation} onChange={event => setAbbreviation(event.target.checked)} /> Abbreviate month names</label>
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
    <output>Committed value · {committed}</output>
  </section>;
}
