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
        aria-label="Basic single selection"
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
