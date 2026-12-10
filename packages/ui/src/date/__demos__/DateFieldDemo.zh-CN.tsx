import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { DateRangePopupOptions, DateRangePickerOptions } from "@cedar-design/ui-react/date-range";

const deliveryPopup: DateRangePopupOptions = { placement: "bottom-start", popupClass: ["delivery-calendar", { compact: true }] };
const deliveryCalendar: DateRangePickerOptions = { dayStartOfWeek: 1 };

export default function DeliveryFields() {
  const [date, setDate] = useState<string | undefined>("2026-12-10");
  const [period, setPeriod] = useState(["2026-12-12", "2026-12-16"]);
  const [editingWindow, setEditingWindow] = useState([
    "2026-12-12",
    "2026-12-16",
  ]);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <label htmlFor="visit-date">预约日期</label>
      <CDate
        id="visit-date" name="deliveryDate" required
        format="DD/MM/YYYY"
        value={date}
        onChange={(value) =>
          setDate(typeof value === "string" ? value : undefined)
        }
      />
      <CDateRange
        format="DD/MM/YYYY"
        value={period}
        popupProps={deliveryPopup}
        dateRangePickerProps={deliveryCalendar}
        placeholder={["配送开始日期", "配送结束日期"]}
        onChange={(value) => {
          if (
            Array.isArray(value) &&
            value.every((d): d is string => typeof d === "string")
          )
            setPeriod(value);
        }}
      />
      <p>
        已保存日期{" "}
        <output>{[date, ...period].filter(Boolean).join(" / ")}</output>
      </p>
      <section aria-label="编辑配送日期范围">
        <h3>编辑配送日期范围</h3>
        <CDateRange
          aria-label="编辑配送日期范围"
          editMode="click"
          renderExtra={() => <p>通过底部确认按钮保存更改。</p>}
          actions={({selectNow, nowDisabled}) => <button type="button" disabled={nowDisabled} onClick={selectNow}>将当前端点设为今天</button>}
          value={editingWindow}
          onChange={(next) => {
            if (
              Array.isArray(next) &&
              next.every((day): day is string => typeof day === "string")
            )
              setEditingWindow(next);
          }}
        />
        <p>
          已保存的配送日期范围 <output>{editingWindow.join(" – ")}</output>
        </p>
      </section>
    </CConfigProvider>
  );
}
