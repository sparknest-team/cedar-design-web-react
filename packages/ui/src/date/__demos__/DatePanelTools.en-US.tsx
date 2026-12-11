import { useState } from "react";

function recentRange(months: number) {
  const end = new Date();
  const start = new Date(end);
  if (months === 0) {
    start.setDate(start.getDate() - 2);
  } else {
    start.setDate(1);
    start.setMonth(start.getMonth() - months);
    const lastDay = new Date(start.getFullYear(), start.getMonth() + 1, 0).getDate();
    start.setDate(Math.min(end.getDate(), lastDay));
  }
  return [start, end];
}

const rangeShortcuts = [
  { label: "Last 3 days", value: () => recentRange(0) },
  { label: "Last month", value: () => recentRange(1) },
  { label: "Last 6 months", value: () => recentRange(6) },
  { label: "Last year", value: () => recentRange(12) },
];

const shortcuts = rangeShortcuts.map(({ label, value }) => ({ label, value: () => value()[0] }));

export default function DatePanelTools() {
  const [selected, setSelected] = useState("2025-01-15 09:00:00");
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  return <section>
    <p>Selected date · {selected} / Calendar viewport · {viewport}</p>
    <CDatePicker showTime disableConfirm={false}
      value={selected} onValueChange={value => setSelected(String(value ?? ""))}
      pickerValue={viewport} onPickerValueChange={value => {
        if (typeof value === "string") setViewport(value);
      }} shortcuts={shortcuts} />
    <p>Confirm to apply a range shortcut.</p>
    <div role="group" aria-label="Range selection mode">
      <CButton size="sm" variant={grouping === "part" ? "tonal" : "text"} aria-pressed={grouping === "part"}
        onClick={() => setGrouping("part")}>Select in sequence</CButton>
      <CButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"} aria-pressed={grouping === "endpoint"}
        onClick={() => setGrouping("endpoint")}>Edit each endpoint</CButton>
    </div>
    <CDateRangePicker showTime disableConfirm={false} rangeGrouping={grouping}
      defaultValue={["2025-01-10 09:00:00", "2025-01-15 09:00:00"]} shortcuts={rangeShortcuts} />
  </section>;
}
