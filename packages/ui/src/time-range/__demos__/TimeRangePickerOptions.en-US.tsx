import { useState } from "react";

export default function TimeRangePickerOptions() {
  const [mode, setMode] = useState("minutes");
  const [committed, setCommitted] = useState("");
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return <section>
    <label>Panel options
      <select value={mode} onChange={event => { setMode(event.target.value); setCommitted(""); }}>
        <option value="minutes">Hours and minutes</option>
        <option value="seconds">Show seconds</option>
        <option value="step">Hour, minute and second steps</option>
        <option value="readonly">Read only</option>
        <option value="immediate">Commit on selection</option>
        <option value="limits">Time limits and disabled options</option>
        <option value="meridiem">12-hour clock</option>
        <option value="overnight">End on the following day</option>
        <option value="confirmation">Draft and confirmation</option>
      </select>
    </label>
    {mode === "minutes" && <CTimeRangePicker format="HH:mm" defaultValue={["09:00", "18:00"]}
      onValueChange={record} />}
    {mode === "seconds" && <CTimeRangePicker format="HH:mm:ss" defaultValue={["09:10:20", "18:30:40"]}
      onValueChange={record} />}
    {mode === "step" && <CTimeRangePicker step={{ hour: 2, minute: 5, second: 10 }} defaultValue={["10:00:00", "18:00:00"]}
      onValueChange={record} />}
    {mode === "readonly" && <CTimeRangePicker readOnly format="HH:mm" defaultValue={["07:10", "18:00"]}
      onValueChange={record} />}
    {mode === "immediate" && <CTimeRangePicker disableConfirm defaultValue={["09:00:00", "18:00:00"]}
      onValueChange={record} />}
    {mode === "limits" && <CTimeRangePicker format="HH:mm:ss" min="10:30:38" max="18:40:22" defaultValue={["10:30:40", "18:40:22"]}
        disabledHours={() => Array.from({ length: 12 }, (_, index) => index * 2 + 1)}
        disabledMinutes={hour => hour === 10 ? [0, 15, 45] : []}
        disabledSeconds={(hour, minute) => hour === 10 && minute === 30 ? [41, 43, 45] : []}
      onValueChange={record} />}
    {mode === "meridiem" && <CTimeRangePicker use12Hours format="hh:mm:ss A" defaultValue={["09:00:00 AM", "06:00:00 PM"]}
      onValueChange={record} />}
    {mode === "overnight" && <CTimeRangePicker showNextDay defaultValue={["22:00:00", "06:00:00"]}
      onValueChange={record} />}
    {mode === "confirmation" ? <Confirmation /> : <output>Committed value · {committed}</output>}
  </section>;
}

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

function Confirmation() {
  const [time, setTime] = useState(["09:30", "18:00"]);
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>Commit immediately</CCheckbox>
    <CCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>Hide unavailable hours (00–07)</CCheckbox>
    <CCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>Read-only</CCheckbox>
    <CButton variant="outline" onClick={() => setTime(["11:00", "20:00"])}>Set time to 11:00 – 20:00</CButton>
    <CTimeRangePicker value={time} format="HH:mm" onValueChange={setTime}
      disabledHours={disabledHours} hideDisabledOptions={hideDisabled} readOnly={readOnly}
      disableConfirm={immediate} onConfirm={() => setConfirmations(count => count + 1)}
      renderExtra={() => immediate ? null : <p>Choose a time, then confirm to save it.</p>} />
    <output>Committed time · {time.join(" – ")}</output>
    <output>Confirmations · {confirmations}</output>
  </div>;
}
