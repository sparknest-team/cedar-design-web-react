import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateSelectionLimits() {
  const [limited, setLimited] = useState(true);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const [week, setWeek] = useState<0 | 1 | 6>(1);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <p>仅允许选择 2025 年 2 月；移除限制不会改变已有选中值。</p>
      <CButton onClick={() => setLimited((prev) => !prev)}>
        {limited ? "移除日期限制" : "恢复日期限制"}
      </CButton>
      <CSpace wrap>
        <CButton onClick={() => setWeek(0)}>周日起始</CButton>
        <CButton onClick={() => setWeek(1)}>周一起始</CButton>
        <CButton onClick={() => setWeek(6)}>周六起始</CButton>
      </CSpace>
      <div>
        <p>字段：管理输入与浮层；面板参数放在 datePickerProps。</p>
        <CDate
          aria-label="选择日期"
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          value={fieldValue}
          onValueChange={setFieldValue}
          datePickerProps={{ dayStartOfWeek: week }}
          placeholder="选择日期"
        />
      </div>
      <div>
        <p>纯面板：直接嵌入页面，不使用 open</p>
        <CDatePicker
          min={limited ? "2025-02-01" : undefined}
          max={limited ? "2025-02-28" : undefined}
          value={panelValue}
          onValueChange={setPanelValue}
          dayStartOfWeek={week}
          disableConfirm={false}
        />
        <p>已提交：{String(panelValue ?? "")}</p>
      </div>
    </div>
  );
}
