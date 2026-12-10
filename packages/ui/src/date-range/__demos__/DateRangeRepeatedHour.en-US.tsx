import { useState } from "react";

const original = [Date.parse("2026-11-01T06:45:00Z"), Date.parse("2026-11-01T07:30:00Z")];

export default function DateRangeRepeatedHour() {
  const [saved, setSaved] = useState(original);
  const [draft, setDraft] = useState<number>();

  return (
    <section>
      <p>Choose 01:30 and confirm. The start changes from 06:45 UTC to 06:30 UTC.</p>
      <CDateRangePicker value={saved} valueFormat="timestamp" timeZone="America/New_York"
        showTime rangeGrouping="endpoint" disabled={[false, true]} min={Date.parse("2026-11-01T06:10:00Z")}
        showNowButton={false} disableConfirm={false}
        onSelect={value => { if (Array.isArray(value) && typeof value[0] === "number") setDraft(value[0]); }}
        onValueChange={value => {
          if (Array.isArray(value) && typeof value[0] === "number" && typeof value[1] === "number") {
            setSaved([value[0], value[1]]);
          }
        }}
        onConfirm={() => setDraft(undefined)} />
      <p>Draft start in UTC <output aria-label="Draft start in UTC">{draft === undefined ? "—" : new Date(draft).toISOString()}</output></p>
      <p>Saved start in UTC <output aria-label="Saved start in UTC">{new Date(saved[0]).toISOString()}</output></p>
    </section>
  );
}
