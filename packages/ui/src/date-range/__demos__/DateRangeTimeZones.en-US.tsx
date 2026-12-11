import { useState } from "react";

const presets = [
  {
    title: "New York repeated hour",
    zone: "America/New_York",
    start: Date.parse("2026-11-01T06:30:00.123Z"),
    end: Date.parse("2026-11-01T07:30:00.456Z"),
  },
  {
    title: "Lord Howe half-hour gap",
    zone: "Australia/Lord_Howe",
    start: Date.parse("2026-10-03T14:45:00.123Z"),
    end: Date.parse("2026-10-03T16:00:00Z"),
  },
];

const scenarioOptions = presets.map(({ title }, index) => ({ label: title, value: String(index) }));

export default function DateRangeTimeZones() {
  const [scenario, setScenario] = useState(0);
  const [zone, setZone] = useState(presets[0].zone);
  const [saved, setSaved] = useState([presets[0].start, presets[0].end]);
  const [draftEnd, setDraftEnd] = useState<number>();
  const preset = presets[scenario];
  const zoneOptions = [preset.zone, "UTC", "Asia/Shanghai"].map((name) => ({ label: name, value: name }));

  return (
    <section aria-label="Date ranges across daylight-saving changes" style={{ display: "grid", justifyItems: "start", gap: 12 }}>
      <CSpace wrap align="center">
        <span>Daylight-saving example</span>
        <CSelect
          aria-label="Daylight-saving example"
          value={String(scenario)}
          options={scenarioOptions}
          clearable={false}
          style={{ width: 220 }}
          onValueChange={(nextValue) => {
            const next = Number(nextValue);
            if (!Number.isInteger(next) || !presets[next]) return;
            setScenario(next);
            setZone(presets[next].zone);
            setSaved([presets[next].start, presets[next].end]);
            setDraftEnd(undefined);
          }}
        />
      </CSpace>
      <CSpace wrap align="center">
        <span>Display time zone</span>
        <CSelect
          aria-label="Display time zone"
          value={zone}
          options={zoneOptions}
          clearable={false}
          style={{ width: 220 }}
          onValueChange={(next) => {
            if (typeof next === "string") setZone(next);
          }}
        />
      </CSpace>
      <p style={{ margin: 0 }}>
        {scenario === 0
          ? "The locked start is the second 01:30 in New York. Choose November 2 for the end, optionally switch display zones, then confirm. The start keeps its original instant. Changing the end date preserves its clock and milliseconds."
          : "In Lord Howe, the clock jumps from 01:59:59 to 02:30. The 02:00 option is unavailable, and you can choose 02:30 for the end."}
      </p>
      <CDateRangePicker
        key={preset.zone}
        value={saved}
        valueFormat="timestamp"
        timeZone={zone}
        format="YYYY-MM-DD HH:mm:ss"
        showTime
        rangeGrouping="endpoint"
        disabled={[true, false]}
        showNowButton={false}
        disableConfirm={false}
        onSelect={(next) => {
          if (Array.isArray(next) && typeof next[1] === "number") setDraftEnd(next[1]);
        }}
        onValueChange={(next) => {
          if (
            Array.isArray(next) &&
            next.length === 2 &&
            typeof next[0] === "number" &&
            typeof next[1] === "number"
          ) {
            setSaved([next[0], next[1]]);
          }
        }}
        onConfirm={() => setDraftEnd(undefined)}
      />
      <p style={{ margin: 0 }}>
        Draft end in UTC{" "}
        <output aria-label="Draft end in UTC">{draftEnd === undefined ? "—" : new Date(draftEnd).toISOString()}</output>
      </p>
      <p style={{ margin: 0 }}>
        Saved start in UTC{" "}
        <output aria-label="Saved start in UTC">{new Date(saved[0]).toISOString()}</output>
      </p>
      <p style={{ margin: 0 }}>
        Saved end in UTC{" "}
        <output aria-label="Saved end in UTC">{new Date(saved[1]).toISOString()}</output>
      </p>
    </section>
  );
}
