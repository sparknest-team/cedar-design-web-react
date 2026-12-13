import { useState } from "react";

const types = [
  { value: "date", label: "date" },
  { value: "month", label: "month" },
  { value: "year", label: "year" },
] as const;
const positions = [
  { value: "left", label: "left" },
  { value: "right", label: "right" },
  { value: "bottom", label: "bottom" },
] as const;
const dateShortcuts = [{ label: "十月工作日", value: "2026-10-20 09:30:00" }];
const rangeShortcuts = [{ label: "十月工作日区间", value: ["2026-10-20 09:30:00", "2026-10-22 18:00:00"] }];

export default function ResponsiveDatePanels() {
  const [type, setType] = useState<"date" | "month" | "year">("date");
  const [shortcutsPosition, setShortcutsPosition] = useState<"left" | "right" | "bottom">("left");
  const [date, setDate] = useState("2026-10-20 09:30:00");
  const [range, setRange] = useState(["2026-10-20 09:30:00", "2026-10-22 18:00:00"]);

  return (
    <CSpace direction="column" size={16}>
      <CForm layout="vertical">
        <CFormItem layout="vertical" size="sm" label="日期精度">
          <CRadioGroup
            aria-label="日期精度"
            variant="enclosed"
            size="sm"
            options={[...types]}
            value={type}
            onValueChange={(next) => setType(next as typeof type)}
          />
        </CFormItem>
        <CFormItem layout="vertical" size="sm" label="独立面板快捷位置">
          <CRadioGroup
            aria-label="独立面板快捷位置"
            variant="enclosed"
            size="sm"
            options={[...positions]}
            value={shortcutsPosition}
            onValueChange={(next) => setShortcutsPosition(next as typeof shortcutsPosition)}
          />
        </CFormItem>
      </CForm>
      <section aria-label="独立日期与范围面板">
        <h4>{type} · DatePicker / DateRangePicker</h4>
        <CSpace wrap align="flex-start" size={16}>
          <CDatePicker key={"date-" + type} type={type} disableConfirm={false} />
          <CDateRangePicker key={"range-" + type} type={type} disableConfirm={false} />
        </CSpace>
      </section>
      <section aria-label="独立日期时间面板">
        <h4>DatePicker · 时间与快捷项</h4>
        <CDatePicker
          value={date}
          showTime
          shortcuts={dateShortcuts}
          shortcutsPosition={shortcutsPosition}
          disableConfirm={false}
          onValueChange={(value) => {
            if (typeof value === "string") setDate(value);
          }}
        />
        <p role="status" aria-label="已保存日期时间">{date}</p>
      </section>
      <section aria-label="独立日期时间范围面板">
        <h4>DateRangePicker · 时间与快捷项</h4>
        <CDateRangePicker
          value={range}
          showTime
          shortcuts={rangeShortcuts}
          shortcutsPosition={shortcutsPosition}
          disableConfirm={false}
          onValueChange={(value) => {
            if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setRange(value);
          }}
        />
        <p role="status" aria-label="已保存日期时间范围">{range.join(" – ")}</p>
      </section>
    </CSpace>
  );
}
