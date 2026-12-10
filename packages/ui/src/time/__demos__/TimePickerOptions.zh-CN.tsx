import { useState } from "react";

export default function TimePickerOptions() {
  const [mode, setMode] = useState("minutes");
  const [committed, setCommitted] = useState("");
  function record(value: unknown) {
    setCommitted(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
  }
  return <section>
    <label>面板配置
      <select value={mode} onChange={event => { setMode(event.target.value); setCommitted(""); }}>
        <option value="minutes">小时和分钟</option>
        <option value="seconds">显示秒</option>
        <option value="step">独立步长</option>
        <option value="readonly">只读</option>
        <option value="immediate">选择后立即提交</option>
        <option value="limits">时间上下限与禁用选项</option>
        <option value="meridiem">十二小时制</option>
      </select>
    </label>
    {mode === "minutes" && <CTimePicker format="HH:mm" defaultValue="09:00"
      onValueChange={record} />}
    {mode === "seconds" && <CTimePicker format="HH:mm:ss" defaultValue="09:10:20"
      onValueChange={record} />}
    {mode === "step" && <CTimePicker step={{ hour: 2, minute: 5, second: 10 }} defaultValue="10:00:00"
      onValueChange={record} />}
    {mode === "readonly" && <CTimePicker readOnly format="HH:mm" defaultValue="07:10"
      onValueChange={record} />}
    {mode === "immediate" && <CTimePicker disableConfirm defaultValue="09:00:00"
      onValueChange={record} />}
    {mode === "limits" && <CTimePicker format="HH:mm:ss" min="10:30:38" max="18:40:22" defaultValue="10:30:40"
        disabledHours={() => Array.from({ length: 12 }, (_, index) => index * 2 + 1)}
        disabledMinutes={hour => hour === 10 ? [0, 15, 45] : []}
        disabledSeconds={(hour, minute) => hour === 10 && minute === 30 ? [41, 43, 45] : []}
      onValueChange={record} />}
    {mode === "meridiem" && <CTimePicker use12Hours format="hh:mm:ss A" defaultValue="09:00:00 AM"
      onValueChange={record} />}
    <output>已提交值 · {committed}</output>
  </section>;
}
