import { useState } from "react";

export default function DatePickerExample() {
  const [selected, setSelected] = useState("2026-12-04");
  return <section aria-label="Delivery date">
    <p>Use the year or month in the calendar header to jump to another period. Choose a year, then a month, and finally the delivery date.</p>
    <CDatePicker defaultValue="2026-12-04" onValueChange={value => {
      setSelected(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
    }} />
    <output>Selected delivery date · {selected}</output>
  </section>;
}
