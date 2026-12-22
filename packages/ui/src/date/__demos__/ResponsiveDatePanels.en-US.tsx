import { useState } from "react";

const positions = [
  { value: "left", label: "left" },
  { value: "right", label: "right" },
  { value: "bottom", label: "bottom" },
] as const;
const types = ["date", "month", "year"] as const;
const shortcuts = [{ label: "October workday", value: "2026-10-20 09:30:00" }];
const rangeShortcuts = [
  {
    label: "October workdays",
    value: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"],
  },
];

export default function ResponsiveDatePanels() {
  const [selected, setSelected] = useState("2026-10-20 09:30:00");
  const [selectedRange, setSelectedRange] = useState(["2026-10-20 09:30:00", "2026-10-22 18:00:00"]);
  const [position, setPosition] = useState<"left" | "right" | "bottom">("left");

  return (
    <div>
      <CFormItem layout="vertical" size="sm" label="Panel shortcut position">
        <CRadioGroup
          aria-label="Panel shortcut position"
          variant="enclosed"
          size="sm"
          options={[...positions]}
          value={position}
          onValueChange={(next) => setPosition(next as typeof position)}
        />
      </CFormItem>

      {types.map((type) => (
        <section key={type} aria-label={`Standalone ${type} panel`}>
          <h4>{type} · DatePicker / DateRangePicker</h4>
          <CDatePicker type={type} disableConfirm={false} />
          <CDateRangePicker type={type} disableConfirm={false} />
        </section>
      ))}
      <section aria-label="Standalone date-time panel">
        <h4>DatePicker · Time and shortcuts</h4>
        <CDatePicker
          value={selected}
          showTime
          shortcuts={shortcuts}
          shortcutsPosition={position}
          disableConfirm={false}
          onValueChange={(value) => {
            if (typeof value === "string") setSelected(value);
          }}
        />
      </section>
      <p role="status" aria-label="Saved date and time">{selected}</p>
      <section aria-label="Standalone date-time range panel">
        <h4>DateRangePicker · Time and shortcuts</h4>
        <CDateRangePicker
          value={selectedRange}
          showTime
          shortcuts={rangeShortcuts}
          shortcutsPosition={position}
          disableConfirm={false}
          onValueChange={(value) => {
            if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) {
              setSelectedRange(value);
            }
          }}
        />
      </section>
      <p role="status" aria-label="Saved date-time range">{JSON.stringify(selectedRange)}</p>
    </div>
  );
}
