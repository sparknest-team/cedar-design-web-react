import { useState } from "react";
import type { CheckboxValue } from "@cedar-design/ui-react/checkbox";

const choices = ["1", "2", "3"];
const plainOptions = ["Plain 1", "Plain 2", "Plain 3"];
const options = choices.map(value => ({ value, label: `Option ${value}`, disabled: value === "3" }));

const sectionStyle = { minWidth: 0, maxWidth: "100%" };
const headingStyle = { margin: "0 0 12px", fontSize: 14 };

export default function GroupDeclarations() {
  const [plain, setPlain] = useState<CheckboxValue[] | null>(["Plain 1"]);
  const [selected, setSelected] = useState<CheckboxValue[] | null>(["1"]);
  const children = choices.map(value => <CCheckbox key={value} value={value}>Option {value}</CCheckbox>);

  return <div style={{ ...sectionStyle, display: "grid", gap: 24 }}>
    <section style={sectionStyle} data-comparison-scene="checkbox-group">
      <h4 style={headingStyle}>checkbox group</h4>
      <CSpace direction="column" size="lg">
        <CCheckbox.Group defaultValue={["1"]}>{children}</CCheckbox.Group>
        <CCheckbox.Group orientation="vertical">{children}</CCheckbox.Group>
      </CSpace>
    </section>
    <section style={sectionStyle} data-comparison-scene="checkbox-group-options">
      <h4 style={headingStyle}>checkbox group options</h4>
      <CSpace direction="column" size="lg">
        <CCheckbox.Group value={plain} onValueChange={setPlain} options={plainOptions} />
        <CCheckbox.Group value={selected} onValueChange={setSelected} options={options} />
        <CCheckbox.Group value={selected} onValueChange={setSelected} options={options}
          renderLabel={({ data }) => <CTag>{String(data.label)}</CTag>} />
      </CSpace>
    </section>
  </div>;
}
