import { useState } from "react";

const positions = [
  { value: "left", label: "left" },
  { value: "right", label: "right" },
  { value: "bottom", label: "bottom" },
] as const;
const types = ["date", "month", "year"] as const;
const shortcuts = [{ label: "本月工作日", value: "2026-10-20 09:30:00" }];
const rangeShortcuts = [
  {
    label: "本月工作日范围",
    value: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"],
  },
];

export default function ResponsiveDatePanels() {
  const [selected, setSelected] = useState("2026-10-20 09:30:00");
  const [selectedRange, setSelectedRange] = useState(["2026-10-20 09:30:00", "2026-10-22 18:00:00"]);
  const [position, setPosition] = useState<"left" | "right" | "bottom">("left");

  return (
    <div>
      <CFormItem layout="vertical" size="sm" label="独立面板快捷位置">
        <CRadioGroup
          aria-label="独立面板快捷位置"
          variant="enclosed"
          size="sm"
          options={[...positions]}
          value={position}
          onValueChange={(next) => setPosition(next as typeof position)}
        />
      </CFormItem>

      {types.map((type) => (
        <section key={type} aria-label={`独立 ${type} 面板`}>
          <h4>{type} · DatePicker / DateRangePicker</h4>
          <CDatePicker type={type} disableConfirm={false} />
          <CDateRangePicker type={type} disableConfirm={false} />
        </section>
      ))}
      <section aria-label="独立日期时间面板">
        <h4>DatePicker · 时间与快捷项</h4>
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
      <p role="status" aria-label="独立日期时间已提交">{selected}</p>
      <section aria-label="独立日期时间范围面板">
        <h4>DateRangePicker · 时间与快捷项</h4>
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
      <p role="status" aria-label="独立日期时间范围已提交">{JSON.stringify(selectedRange)}</p>
    </div>
  );
}
