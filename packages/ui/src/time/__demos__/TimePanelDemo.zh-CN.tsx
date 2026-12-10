import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimePanelDemo() {
  const [time, setTime] = useState("09:30");
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return <div style={{ display: "grid", gap: 12 }}>
    <CCheckbox checked={immediate} onValueChange={v => setImmediate(v === true)}>选择后立即提交</CCheckbox>
    <CCheckbox checked={hideDisabled} onValueChange={v => setHideDisabled(v === true)}>隐藏禁用小时（00–07）</CCheckbox>
    <CCheckbox checked={readOnly} onValueChange={v => setReadOnly(v === true)}>只读</CCheckbox>
    <CButton variant="outline" onClick={() => setTime("13:45")}>外部更新为 13:45</CButton>
    <CTimePicker value={time} format="HH:mm" onValueChange={setTime}
      disabledHours={disabledHours} hideDisabledOptions={hideDisabled} readOnly={readOnly}
      disableConfirm={immediate} onConfirm={() => setConfirmations(count => count + 1)}
      renderExtra={() => immediate ? null : <p>选择时间后，点击确认保存。</p>} />
    <output>已提交时间 · {time}</output>
    <output>确认次数 · {confirmations}</output>
  </div>;
}
