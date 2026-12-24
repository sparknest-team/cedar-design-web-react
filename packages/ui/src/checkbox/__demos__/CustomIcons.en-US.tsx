import { useState } from "react";

const iconStyle = {
  display: "inline-flex", justifyContent: "center", alignItems: "center",
  width: 28, height: 28, border: "1px solid currentColor", borderRadius: 4,
};

export default function CustomIcons() {
  const [checked, setChecked] = useState(true);
  return <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 12 }}>
    <CCheckbox checked={checked} onValueChange={next => setChecked(next === true)}
      iconSize={28} checkedColor="#137547" uncheckedColor="#656565">Numeric size (px) and instance colors</CCheckbox>
    <CCheckbox iconSize="1.5rem" ripple={false}>CSS length without ripple</CCheckbox>
    <CCheckbox checked={checked} onValueChange={next => setChecked(next === true)}
      checkedIcon={<span style={iconStyle} aria-hidden="true">✓</span>}
      uncheckedIcon={<span style={iconStyle} aria-hidden="true">○</span>}>Custom icons retain native keyboard and accessibility semantics</CCheckbox>
    <CCheckbox.Group defaultValue={["a"]} options={[
      { value: "a", label: "Plan A" }, { value: "b", label: "Plan B" },
    ]} renderCheckbox={({ checked: selected }) => <span style={iconStyle}>{selected ? "✓" : "○"}</span>} />
  </div>;
}
