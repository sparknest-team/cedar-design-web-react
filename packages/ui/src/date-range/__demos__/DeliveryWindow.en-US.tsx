import { useState } from "react";

export default function DeliveryWindow() {
  const [window, setWindow] = useState(["2026-12-02 09:00:00", "2026-12-05 18:00:00"]);
  return <section aria-label="Delivery window">
    <CDateRangePicker rangeGrouping="endpoint" showTime disableConfirm={false} value={window}
      onChange={next => {
        if (Array.isArray(next) && next.every((part): part is string => typeof part === "string")) setWindow(next);
      }}/>
    <output>{window.join(" – ")}</output>
  </section>;
}
