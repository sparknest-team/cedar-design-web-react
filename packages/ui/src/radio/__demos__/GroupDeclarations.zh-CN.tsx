import { useState } from "react";
import type { RadioValue } from "@cedar-design/ui-react/radio";

const choices = ["1", "2", "3"];
const plainOptions = ["普通选项 1", "普通选项 2", "普通选项 3"];
const options = choices.map(value => ({ value, label: `选项 ${value}`, disabled: value === "3" }));

const sectionStyle = { minWidth: 0, maxWidth: "100%" };
const headingStyle = { margin: "0 0 12px", fontSize: 14 };

export default function GroupDeclarations() {
  const [plain, setPlain] = useState<RadioValue | null>("普通选项 1");
  const [selected, setSelected] = useState<RadioValue | null>("1");

  return <div style={{ ...sectionStyle, display: "grid", gap: 24 }}>
    <section style={sectionStyle} data-comparison-scene="group">
      <h4 style={headingStyle}>单选框组</h4>
      <CSpace direction="column" size="lg">
        <CRadio.Group>
          {["A", "B", "C", "D"].map(value => <CRadio key={value} value={value}>{value}</CRadio>)}
        </CRadio.Group>
        <CRadio.Group>
          {["A", "B", "C", "D"].map(value => <CRadio key={value} value={value} disabled={value === "D"}>{value}</CRadio>)}
        </CRadio.Group>
      </CSpace>
    </section>
    <section style={sectionStyle} data-comparison-scene="group-options">
      <h4 style={headingStyle}>单选框组选项</h4>
      <CSpace direction="column" size="lg">
        <CRadio.Group value={plain} onValueChange={setPlain} options={plainOptions} />
        <CRadio.Group value={selected} onValueChange={setSelected} options={options} />
        <CRadio.Group value={selected} onValueChange={setSelected} options={options}
          renderLabel={({ data }) => <CTag>{String(data.label)}</CTag>} />
      </CSpace>
    </section>
  </div>;
}
