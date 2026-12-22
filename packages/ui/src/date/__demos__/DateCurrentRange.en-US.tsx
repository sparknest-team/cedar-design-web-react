import { useState } from "react";

export default function DateCurrentRange() {
  const [today] = useState(() => new globalThis.Date());
  const [selected, setSelected] = useState(() => {
    const yesterday = new globalThis.Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday;
  });
  const [showCurrent, setShowCurrent] = useState(true);
  const [showNowButton, setShowNowButton] = useState(true);
  const [exchangeTime, setExchangeTime] = useState(true);
  const [range, setRange] = useState(["2025-01-05 09:00", "2025-01-10 18:00"]);

  return (
    <div>
      <p>Use the controls to highlight today or show the Now button.</p>
      <CCheckbox checked={showCurrent} onValueChange={(next) => setShowCurrent(next === true)}> Highlight today</CCheckbox>
      <CCheckbox checked={showNowButton} onValueChange={(next) => setShowNowButton(next === true)}> Show Now button</CCheckbox>
      <CDatePicker
        value={selected}
        valueFormat="Date"
        defaultPickerValue={today}
        showCurrent={showCurrent}
        showNowButton={showNowButton}
        disableConfirm={false}
        onValueChange={(value) => {
          if (value instanceof globalThis.Date) setSelected(value);
        }}
      />
      <p>Saved date: {String(selected)}</p>
      <CCheckbox checked={exchangeTime} onValueChange={(next) => setExchangeTime(next === true)}>
        {" "}Swap times when dates are picked in reverse
      </CCheckbox>
      <p>Pick the later date first, then the earlier date and compare the endpoint times.</p>
      <CDateRangePicker
        value={range}
        showTime
        format="YYYY-MM-DD HH:mm"
        valueFormat="YYYY-MM-DD HH:mm"
        exchangeTime={exchangeTime}
        disableConfirm={false}
        onValueChange={(value) => {
          if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setRange(value);
        }}
      />
      <p>Saved range: {JSON.stringify(range)}</p>
    </div>
  );
}
