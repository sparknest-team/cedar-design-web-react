import { useState } from "react";

export default function DateCurrentRange() {
  const [today] = useState(() => new globalThis.Date());
  const [selected, setSelected] = useState(() => {
    const yesterday = new globalThis.Date(today);
    yesterday.setDate(yesterday.getDate() - 1);
    return yesterday;
  });
  const [showCurrent, setShowCurrent] = useState(true);
  const [showNow, setShowNow] = useState(true);
  const [exchangeTime, setExchangeTime] = useState(true);
  const [draft, setDraft] = useState(["2025-01-05 09:00", "2025-01-10 18:00"]);
  const [saved, setSaved] = useState(draft);

  return (
    <CSpace direction="column" size={16}>
      <section aria-label="Current day marker">
        <p>Highlighting today and the Now button are independent options.</p>
        <CSpace wrap>
          <CCheckbox checked={showCurrent} onValueChange={(next) => setShowCurrent(next === true)}>Highlight today</CCheckbox>
          <CCheckbox checked={showNow} onValueChange={(next) => setShowNow(next === true)}>Show Now button</CCheckbox>
        </CSpace>
        <CDatePicker
          value={selected}
          defaultPickerValue={today}
          valueFormat="Date"
          showCurrent={showCurrent}
          showNowButton={showNow}
          disableConfirm={false}
          onValueChange={(value) => {
            if (value instanceof globalThis.Date) setSelected(value);
          }}
        />
        <p>Confirmed date: <output aria-label="Saved date">{selected.toLocaleDateString("en-US")}</output></p>
      </section>
      <section aria-label="Range draft">
        <CCheckbox checked={exchangeTime} onValueChange={(next) => setExchangeTime(next === true)}>
          Exchange times when selecting dates in reverse
        </CCheckbox>
        <p>Pick the later date first, then the earlier date, and compare the endpoint times.</p>
        <CDateRangePicker
          value={saved}
          showTime
          rangeGrouping="part"
          exchangeTime={exchangeTime}
          format="YYYY-MM-DD HH:mm"
          valueFormat="YYYY-MM-DD HH:mm"
          disableConfirm={false}
          onSelect={(value) => {
            if (Array.isArray(value)) setDraft(value.map((part) => String(part ?? "—")));
          }}
          onValueChange={(value) => {
            if (Array.isArray(value) && value.every((part): part is string => typeof part === "string")) setSaved(value);
          }}
        />
        <p>Draft: <output aria-label="Draft date range">{draft.join(" – ")}</output></p>
        <p>Confirmed range: <output aria-label="Saved date range">{saved.join(" – ")}</output></p>
      </section>
    </CSpace>
  );
}
