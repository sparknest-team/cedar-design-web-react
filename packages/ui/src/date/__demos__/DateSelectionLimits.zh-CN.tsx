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
      <CCheckbox checked={limited} onValueChange={(next) => setLimited(next === true)}>
        启用日期限制
      </CCheckbox>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="每周起始日"
        value={week}
        options={[
          { label: "周日起始", value: 0 },
          { label: "周一起始", value: 1 },
          { label: "周六起始", value: 6 },
        ]}
        onValueChange={(next) => {
          if (next === 0 || next === 1 || next === 6) setWeek(next);
        }}
      />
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
