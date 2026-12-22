import { useState } from "react";

const disabledHours = () => [0, 1, 2, 3, 4, 5, 6, 7];

export default function TimeRangePanelBehavior() {
  const [value, setValue] = useState(["09:30", "18:00"]);
  const [immediate, setImmediate] = useState(false);
  const [hideDisabled, setHideDisabled] = useState(false);
  const [readOnly, setReadOnly] = useState(false);
  const [confirmations, setConfirmations] = useState(0);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={immediate} onValueChange={(next) => setImmediate(next === true)}>跳过确认，选择即提交</CCheckbox>
      <CCheckbox checked={hideDisabled} onValueChange={(next) => setHideDisabled(next === true)}>隐藏禁用小时（00–07）</CCheckbox>
      <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>只读（草稿不可提交）</CCheckbox>
      <CButton variant="outline" onClick={() => setValue(["11:00", "20:00"])}>外部替换模型</CButton>
      <CTimeRangePicker
        value={value}
        onValueChange={setValue}
        format="HH:mm"
        disableConfirm={immediate}
        readOnly={readOnly}
        hideDisabledOptions={hideDisabled}
        disabledHours={disabledHours}
        onConfirm={() => setConfirmations((count) => count + 1)}
        renderExtra={() => <p>附加说明使用 renderExtra；选择草稿后点击确认提交。</p>}
      />
      <span>有效确认次数: {confirmations}</span>
      <span>已提交值: {JSON.stringify(value)}</span>
      <p>默认选择只修改草稿，点击确认后上方的已提交值才会更新。</p>
    </CSpace>
  );
}
