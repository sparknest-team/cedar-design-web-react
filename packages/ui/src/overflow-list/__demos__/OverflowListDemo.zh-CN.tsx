import { useState } from "react";
export default function Departments() {
  const [wide, setWide] = useState(false);
  const [from, setFrom] = useState<"start" | "end">("end");
  const [fullLabel, setFullLabel] = useState(false);
  const [hidden, setHidden] = useState(0);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap align="center" size={12}>
        <CButton size="sm" onClick={() => setWide(!wide)}>
          调整列表宽度
        </CButton>
        <CButton
          size="sm"
          onClick={() => setFrom(from === "end" ? "start" : "end")}
        >
          切换折叠方向
        </CButton>
        <CCheckbox
          checked={fullLabel}
          onValueChange={(next) => setFullLabel(next === true)}
        >
          显示完整计数标签
        </CCheckbox>
      </CSpace>
      <COverflowList
        from={from}
        onChange={setHidden}
        style={{ width: wide ? 440 : 238, maxWidth: "100%" }}
        renderOverflow={({ number }) => (
          <CTag style={{ whiteSpace: "nowrap" }}>
            {fullLabel ? <>另有 {number} 个部门</> : <>+{number}</>}
          </CTag>
        )}
      >
        {["设计", "工程", "测试", "运营"].map((name) => (
          <CTag key={name} style={{ width: 92, justifyContent: "center" }}>
            {name}
          </CTag>
        ))}
      </COverflowList>
      <output>已折叠 {hidden}</output>
    </CSpace>
  );
}
