import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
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
    <CConfigProvider locale={cedarEnUS}>
      <label htmlFor="visit-date">Appointment date</label>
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
        placeholder={["Delivery start", "Delivery end"]}
        onChange={(value) => {
          if (
            Array.isArray(value) &&
            value.every((d): d is string => typeof d === "string")
          )
            setPeriod(value);
        }}
      />
      <p>
        Saved dates{" "}
        <output>{[date, ...period].filter(Boolean).join(" / ")}</output>
      </p>
      <section aria-label="Edit delivery window">
        <h3>Edit delivery window</h3>
        <CDateRange
          aria-label="Edit delivery window"
          editMode="click"
          renderExtra={() => <p>Use the confirmation button to save your changes.</p>}
          actions={({selectNow, nowDisabled}) => <button type="button" disabled={nowDisabled} onClick={selectNow}>Use today for this endpoint</button>}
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
          Saved delivery window <output>{editingWindow.join(" – ")}</output>
        </p>
      </section>
    </CConfigProvider>
  );
}
