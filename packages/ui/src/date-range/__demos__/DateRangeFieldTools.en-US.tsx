import { useState } from "react";

const initial = ["2025-01-15 09:00:00", "2025-01-20 18:00:00"];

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

const shortcuts = [
  { label: "Last 3 days", value: () => recentRange(0) },
  { label: "Last month", value: () => recentRange(1) },
  { label: "Last 6 months", value: () => recentRange(6) },
  { label: "Last year", value: () => recentRange(12) },
];

export default function DateRangeFieldTools() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [selected, setSelected] = useState<unknown>(initial);
  const [viewport, setViewport] = useState(["2025-01-01 00:00:00", "2025-02-01 00:00:00"]);
  const [notice, setNotice] = useState("");
  const [shortcutNotice, setShortcutNotice] = useState("");

  return (
    <div>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Range selection mode"
        value={grouping}
        options={[
          { label: "Select in sequence", value: "part" },
          { label: "Edit each endpoint", value: "endpoint" },
        ]}
        onValueChange={(next) => setGrouping(next === "endpoint" ? "endpoint" : "part")}
      />
      <CDateRange
        aria-label="Select date-time range"
        rangeGrouping={grouping}
        showTime
        defaultValue={initial}
        onValueChange={(value) => setSelected(value)}
        inputEditable={false}
        format="DD/MM/YYYY HH:mm:ss"
        pickerValue={viewport}
        shortcuts={shortcuts}
        onPickerValueUpdate={(value) => {
          if (Array.isArray(value) && value.length === 2 && value.every((part): part is string => typeof part === "string")) {
            setViewport(value);
          }
        }}
        onPickerValueChange={(_value, _dates, texts) => {
          setNotice(String(texts));
        }}
        onSelectShortcut={(shortcut) => {
          setShortcutNotice(String(shortcut.label));
        }}
      />
      <p>
        Selected range: {JSON.stringify(selected)} · Controlled viewport: {JSON.stringify(viewport)}
      </p>
      <p>
        Viewport event: {notice} · Shortcut event: {shortcutNotice}
      </p>
      <p>Navigation preserves the selected range. Confirm to apply a shortcut.</p>
    </div>
  );
}
