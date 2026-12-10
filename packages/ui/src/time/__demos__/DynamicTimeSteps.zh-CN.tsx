import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function DynamicTimeSteps() {
  const [value, setValue] = useState<TimeValue>("09:30:00");
  const [coarse, setCoarse] = useState(false);
  const [twelveHours, setTwelveHours] = useState(false);
  const [blockAfternoon, setBlockAfternoon] = useState(false);
  const [accept, setAccept] = useState(true);
  const [proposals, setProposals] = useState(0);
  const rules = {
    format: "HH:mm:ss",
    use12Hours: twelveHours,
    step: { hour: twelveHours ? 5 : 1, minute: coarse ? 30 : 15, second: 10 },
    disabledHours: () => (blockAfternoon ? [15] : []),
  };

  function propose(next: TimeValue) {
    setProposals((count) => count + 1);
    if (accept) setValue(next);
  }
  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={twelveHours} onValueChange={(next) => setTwelveHours(next === true)}>
        十二小时显示 + 5 小时步长
      </CCheckbox>
      <CCheckbox checked={coarse} onValueChange={(next) => setCoarse(next === true)}>
        切换为 30 分钟步长
      </CCheckbox>
      <CCheckbox checked={blockAfternoon} onValueChange={(next) => setBlockAfternoon(next === true)}>
        禁用 15 点（03 PM）
      </CCheckbox>
      <CCheckbox checked={accept} onValueChange={(next) => setAccept(next === true)}>
        父级接受更新
      </CCheckbox>
      <p>确认时按当前步长重新校验；切换规则不会自动修改已提交值。</p>
      <CTime {...rules} aria-label="取件时间字段" value={value} onValueChange={propose} editMode="direct" style={{ width: "100%", maxWidth: 360 }} />
      <CTimePicker
        {...rules}
        value={value ?? undefined}
        onValueChange={propose}
        renderActions={({ canConfirm, confirm }) => (
          <CButton size="xs" variant="text" disabled={!canConfirm} onClick={confirm}>应用时间</CButton>
        )}
      />
      <p>已提交的时间：<output>{String(value ?? "")}</output></p>
      <p role="status">提议次数：{proposals}</p>
    </CSpace>
  );
}
