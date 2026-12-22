import { useState } from "react";

export default function BasicSelection() {
  const [value, setValue] = useState("Shanghai");
  return (
    <CSpace direction="column">
      <CSelect
        value={value}
        onValueChange={(next) => setValue(typeof next === "string" ? next : "")}
        style={{ width: 240 }}
        placeholder="Please select ..."
        aria-label="基础单选示例"
        clearable
      >
        <COption>Beijing</COption>
        <COption>Shanghai</COption>
        <COption>Guangzhou</COption>
        <COption disabled>Disabled</COption>
      </CSelect>
    </CSpace>
  );
}
