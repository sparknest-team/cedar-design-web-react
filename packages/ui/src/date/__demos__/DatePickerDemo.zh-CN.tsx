import { useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

export default function DeliveryDates() {
  const [appointment, setAppointment] = useState("2026-12-10 09:30");
  const [window, setWindow] = useState(["2026-12-10", "2026-12-14"]);
  const [deliveryTimes, setDeliveryTimes] = useState(["2026-12-02 08:30:12", "2026-12-05 18:00:00"]);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <section aria-label="预约时间">
        <h3>预约时间</h3>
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
          已确认的预约时间 <output>{appointment}</output>
        </p>
      </section>
      <section aria-label="配送日期范围">
        <h3>配送日期范围</h3>
        <CDateRangePicker
          value={window}
          renderExtra={() => <p>选好起止日期后即可保存配送时段。</p>}
          actions={({confirm, disabled}) => <button type="button" disabled={disabled} onClick={confirm}>保存配送时段</button>}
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
          已确认的配送日期范围 <output>{window.join(" – ")}</output>
        </p>
      </section>
      <section aria-label="配送起止时刻">
        <h3>配送起止时刻</h3>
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
