import { useState } from "react";

type CalendarDay = string | number | Date | null | undefined;
type CalendarSelection = CalendarDay | CalendarDay[];

export default function DateSelectionLimits() {
  const [limited, setLimited] = useState(true);
  const [firstDay, setFirstDay] = useState<0 | 1 | 6>(1);
  const [fieldValue, setFieldValue] = useState<CalendarSelection>("2025-02-12");
  const [panelValue, setPanelValue] = useState<CalendarSelection>("2025-02-12");
  const bounds = limited ? { min: "2025-02-01", max: "2025-02-28" } : {};

  return (
    <CSpace direction="column" size={16}>
      <p>仅允许选择 2025 年 2 月；切换限制或周起始日不会改变已提交的日期。</p>
      <CSpace wrap>
        <CButton onClick={() => setLimited((prev) => !prev)}>
          {limited ? "移除日期限制" : "恢复日期限制"}
        </CButton>
        <CButton variant={firstDay === 0 ? "tonal" : "outline"} onClick={() => setFirstDay(0)}>周日起始</CButton>
        <CButton variant={firstDay === 1 ? "tonal" : "outline"} onClick={() => setFirstDay(1)}>周一起始</CButton>
        <CButton variant={firstDay === 6 ? "tonal" : "outline"} onClick={() => setFirstDay(6)}>周六起始</CButton>
      </CSpace>
      <section aria-label="预约日期字段">
        <p>字段：管理输入与浮层；面板参数放在 datePickerProps。</p>
        <CDate
          {...bounds}
          aria-label="预约日期字段"
          placeholder="选择日期"
          editMode="direct"
          value={fieldValue}
          onValueChange={setFieldValue}
          datePickerProps={{ dayStartOfWeek: firstDay }}
        />
        <p>已提交值：<output>{JSON.stringify(fieldValue)}</output></p>
      </section>
      <section aria-label="独立日期面板">
        <p>纯面板：直接嵌入页面，选择先写入草稿，确认后提交。</p>
        <CDatePicker
          {...bounds}
          value={panelValue}
          onValueChange={setPanelValue}
          dayStartOfWeek={firstDay}
          disableConfirm={false}
        />
        <p>已提交值：<output>{JSON.stringify(panelValue)}</output></p>
      </section>
    </CSpace>
  );
}
