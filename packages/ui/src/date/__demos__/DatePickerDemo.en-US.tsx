import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

export default function DeliveryDates() {
  const [appointment, setAppointment] = useState("2026-12-10 09:30");
  const [window, setWindow] = useState(["2026-12-10", "2026-12-14"]);
  const [deliveryTimes, setDeliveryTimes] = useState(["2026-12-02 08:30:12", "2026-12-05 18:00:00"]);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <section aria-label="Appointment time">
        <h3>Appointment time</h3>
        <CDatePicker
          value={appointment}
          showTime
          format="YYYY-MM-DD HH:mm"
          valueFormat="YYYY-MM-DD HH:mm"
          disableConfirm={false}
          showNowButton={false}
          timePickerProps={{ step: { minute: 15 } }}
          onValueChange={(value) => {
            if (typeof value === "string") setAppointment(value);
          }}
        />
        <p>
          Confirmed appointment <output>{appointment}</output>
        </p>
      </section>
      <section aria-label="Delivery window">
        <h3>Delivery window</h3>
        <CDateRangePicker
          value={window}
          renderExtra={() => <p>Choose both dates before saving the delivery window.</p>}
          actions={({confirm, disabled}) => <button type="button" disabled={disabled} onClick={confirm}>Save delivery window</button>}
          disableConfirm={false}
          onChange={(value) => {
            if (
              Array.isArray(value) &&
              value.every((day): day is string => typeof day === "string")
            )
              setWindow(value);
          }}
        />
        <p>
          Confirmed delivery window <output>{window.join(" – ")}</output>
        </p>
      </section>
      <section aria-label="Delivery start and end times">
        <h3>Delivery start and end times</h3>
        <CDateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false}
          value={deliveryTimes} timePickerProps={{hideDisabledOptions: true}}
          disabledTime={(_date, side) => ({disabledHours: () => side === "end" ? [10] : []})}
          onChange={value => {
            if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) {
              setDeliveryTimes(value);
            }
          }}
        />
        <output>{deliveryTimes.join(" – ")}</output>
      </section>
    </CConfigProvider>
  );
}
