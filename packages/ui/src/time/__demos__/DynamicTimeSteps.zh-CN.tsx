import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function DynamicTimeSteps() {
  const [value, setValue] = useState<TimeModelValue>("09:30:00");
  const [coarse, setCoarse] = useState(false);
  const [fiveHours, setFiveHours] = useState(false);
  const [blockAfternoon, setBlockAfternoon] = useState(false);
  const [accept, setAccept] = useState(true);
  const [proposals, setProposals] = useState(0);

  const disabledHours = () => (blockAfternoon ? [15] : []);
  const step = {
    hour: fiveHours ? 5 : 1,
    minute: coarse ? 30 : 15,
    second: 10,
  };

  function update(next: TimeModelValue) {
    setProposals((count) => count + 1);
    if (accept) setValue(next);
  }

  return (
    <CSpace className="time-step-demo" direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={fiveHours} onValueChange={(next) => setFiveHours(next === true)}>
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
      <CTime
        aria-label="选择时间"
        value={value}
        format="HH:mm:ss"
        use12Hours={fiveHours}
        step={step}
        disabledHours={disabledHours}
        style={{ width: "100%", maxWidth: 360 }}
        onValueChange={update}
      />
      <span>{String(value ?? "")}</span>
      <span role="status">提议次数：{proposals}</span>
    </CSpace>
  );
}
