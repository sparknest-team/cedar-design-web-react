import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateRangeEntryBoundary() {
  const [limited, setLimited] = useState(true);
  const [blockEnd20, setBlockEnd20] = useState(false);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>(["2025-02-12", "2025-02-14"]);
  const [panelValue, setPanelValue] = useState<CalendarSelection>(["2025-02-12", "2025-02-14"]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p style={{ margin: 0 }}>仅允许选择 2025 年 2 月；移除限制不会改变已有选中值。</p>
      <div>
        <CButton onClick={() => setLimited((prev) => !prev)}>
          {limited ? "移除日期限制" : "恢复日期限制"}
        </CButton>
      </div>
      <div>
        <p>范围字段：管理输入、浮层和确认流程。</p>
        <CDateRange
          aria-label="范围字段"
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          value={fieldValue}
          onValueChange={setFieldValue}
          dayStartOfWeek={1}
        />
      </div>
      <div>
        <p>范围面板：日历从周一开始，点击确认后才提交。</p>
        <CCheckbox checked={blockEnd20} onValueChange={(next) => setBlockEnd20(next === true)}>
          禁用20日结束（不改已提交值）
        </CCheckbox>
        <CDateRangePicker
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          value={panelValue}
          onValueChange={setPanelValue}
          dayStartOfWeek={1}
          disableConfirm={false}
          disabledDate={(date, side) => side === "end" && blockEnd20 && date.getDate() === 20}
          actions={({ confirm, disabled }) => (
            <CButton disabled={disabled} onClick={confirm}>
              提交日期范围
            </CButton>
          )}
        />
        <p>已提交：{Array.isArray(panelValue) ? panelValue.map((item) => String(item ?? "")).join(" ~ ") : ""}</p>
      </div>
    </div>
  );
}
