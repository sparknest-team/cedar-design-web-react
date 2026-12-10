import { useState } from "react";

export default function DatePickerExample() {
  const [selected, setSelected] = useState("2026-12-04");
  return <section aria-label="配送日期">
    <p>点击日历标题中的年份或月份可以跳转。先选年份，再选月份，最后选择配送日期。</p>
    <CDatePicker defaultValue="2026-12-04" onValueChange={value => {
      setSelected(Array.isArray(value) ? value.join(" – ") : String(value ?? ""));
    }} />
    <output>已选配送日期 · {selected}</output>
  </section>;
}
