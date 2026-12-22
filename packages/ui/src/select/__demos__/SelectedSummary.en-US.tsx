import { useState } from "react";

export default function SelectedSummary() {
  const [value, setValue] = useState("Beijing");
  return (
    <CSelect
      aria-label="Select a city"
      style={{ width: 320 }}
      placeholder="Please select ..."
      value={value}
      onValueChange={(next) => setValue(typeof next === "string" ? next : "")}
      renderLabel={(data) => (
        <span>
          <CIconPlus aria-hidden="true" />
          {data?.label}
        </span>
      )}
    >
      <COption>Beijing</COption>
      <COption>Shanghai</COption>
      <COption>Guangzhou</COption>
      <COption disabled>Disabled</COption>
    </CSelect>
  );
}
