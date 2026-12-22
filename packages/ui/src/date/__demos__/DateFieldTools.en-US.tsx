import { useState } from "react";

function pastDate(months: number) {
  const target = new Date();
  if (months === 0) {
    target.setDate(target.getDate() - 3);
  } else {
    const day = target.getDate();
    target.setDate(1);
    target.setMonth(target.getMonth() - months);
    const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
    target.setDate(Math.min(day, lastDay));
  }
  return target;
}

const shortcuts = [
  { label: "3 days ago", value: () => pastDate(0) },
  { label: "1 month ago", value: () => pastDate(1) },
  { label: "6 months ago", value: () => pastDate(6) },
  { label: "1 year ago", value: () => pastDate(12) },
];

export default function DateFieldTools() {
  const initial = "2025-01-15 09:00:00";
  const [selected, setSelected] = useState<unknown>(initial);
  const [viewport, setViewport] = useState("2025-01-01 00:00:00");
  const [notice, setNotice] = useState("");
  const [shortcutNotice, setShortcutNotice] = useState("");

  return (
    <div>
      <CDate
        aria-label="Select date and time"
        showTime
        defaultValue={initial}
        onValueChange={(value) => setSelected(value)}
        inputEditable={false}
        format="DD/MM/YYYY HH:mm:ss"
        datePickerProps={{ pickerValue: viewport, shortcuts }}
        onPickerValueUpdate={(value) => {
          if (typeof value === "string") setViewport(value);
        }}
        onPickerValueChange={(_value, _dates, texts) => {
          setNotice(String(texts));
        }}
        onSelectShortcut={(shortcut) => {
          setShortcutNotice(String(shortcut.label));
        }}
      />
      <p>Selected date: {String(selected ?? "")} · Calendar viewport: {viewport}</p>
      <p>Viewport event: {notice} · Shortcut event: {shortcutNotice}</p>
      <p>Changing months preserves the selected date. Confirm to apply a shortcut.</p>
    </div>
  );
}
