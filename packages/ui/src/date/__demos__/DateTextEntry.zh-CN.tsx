import { useState } from "react";

export default function DateTextEntry() {
  const [date, setDate] = useState("2025-01-15");
  const [range, setRange] = useState(["2025-01-15", "2025-01-20"]);
  const [panelOnly, setPanelOnly] = useState(false);

  return (
    <CSpace direction="column" size={12}>
      <p>按 DD/MM/YYYY 输入日期，Enter 或失焦提交；非法日期和范围外输入恢复已保存的值。</p>
      <CDate aria-label="预约日期" editMode="direct" format="DD/MM/YYYY" valueFormat="YYYY-MM-DD"
        min="2025-01-10" max="2025-01-25" inputEditable={!panelOnly}
        value={date} onValueChange={next => { if (typeof next === "string") setDate(next); }} />
      <p>已保存的预约日期：<output aria-label="已保存的预约日期">{date}</output></p>
      <CSpace align="center">
        <CSwitch aria-label="仅面板选择" value={panelOnly} onValueChange={(next) => setPanelOnly(next === true)} />
        <span>仅面板选择：{String(panelOnly)}</span>
      </CSpace>
      <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
        <legend>配送日期范围</legend>
        <p>起点锁定，终点不能早于起点。</p>
        <CDateRange editMode="direct" placeholder={["开始日期", "结束日期"]}
          format="DD/MM/YYYY" valueFormat="YYYY-MM-DD" disabled={[true, false]} inputEditable={!panelOnly}
          value={range} onValueChange={next => {
            if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setRange(next);
          }} />
        <p>已保存的配送日期范围：<output aria-label="已保存的配送日期范围">{range.join(" – ")}</output></p>
      </fieldset>
    </CSpace>
  );
}
