import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

const initial = ["2025-02-12", "2025-02-14"];

export default function DateRangeEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [blockEnd, setBlockEnd] = useState(false);
  const [field, setField] = useState<CalendarSelection>(initial);
  const [panel, setPanel] = useState<CalendarSelection>(initial);
  const bounds = limited ? { min: "2025-02-01", max: "2025-02-28" } : {};

  return (
    <section aria-label="日期范围入口与边界" style={{ display: "grid", gap: 16, justifyItems: "start" }}>
      <CButton onClick={() => setLimited(value => !value)}>{limited ? "移除日期限制" : "恢复日期限制"}</CButton>
      <CDateRange {...bounds} dayStartOfWeek={1} valueFormat="YYYY-MM-DD" editMode="direct"
        aria-label="日期范围字段" value={field} onValueChange={setField} />
      <section aria-label="独立日期范围面板">
        <CCheckbox checked={blockEnd} onValueChange={value => setBlockEnd(value === true)}>禁用 20 日作为结束日期</CCheckbox>
        <CDateRangePicker {...bounds} dayStartOfWeek={1} valueFormat="YYYY-MM-DD" disableConfirm={false}
          rangeGrouping="part" value={panel} onValueChange={setPanel}
          disabledDate={(date, side) => blockEnd && side === "end" && date.getDate() === 20}
          actions={({ confirm, disabled }) => <CButton disabled={disabled} onClick={confirm}>提交日期范围</CButton>} />
        <p>已提交的范围 <output>{Array.isArray(panel) ? panel.join(" ~ ") : ""}</output></p>
      </section>
    </section>
  );
}
