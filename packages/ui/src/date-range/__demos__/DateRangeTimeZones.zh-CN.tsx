import { useState } from "react";

const presets = [
  {
    title: "纽约重复小时",
    zone: "America/New_York",
    start: Date.parse("2026-11-01T06:30:00.123Z"),
    end: Date.parse("2026-11-01T07:30:00.456Z"),
  },
  {
    title: "豪勋爵岛半小时跳时",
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
    <section aria-label="跨夏令时的日期范围" style={{ display: "grid", justifyItems: "start", gap: 12 }}>
      <CSpace wrap align="center">
        <span>夏令时场景</span>
        <CSelect
          aria-label="夏令时场景"
          value={String(scenario)}
          options={scenarioOptions}
          clearable={false}
          style={{ width: 200 }}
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
        <span>显示时区</span>
        <CSelect
          aria-label="显示时区"
          value={zone}
          options={zoneOptions}
          clearable={false}
          style={{ width: 200 }}
          onValueChange={(next) => {
            if (typeof next === "string") setZone(next);
          }}
        />
      </CSpace>
      <p style={{ margin: 0 }}>
        {scenario === 0
          ? "锁定的开始时间是纽约当天第二次出现的 01:30。将结束日期选为 11 月 2 日，可以先切换显示时区，再点击确认。开始端保留原来的时刻。更改结束日期时，结束端的时分秒和毫秒保持原样。"
          : "豪勋爵岛的时钟从 01:59:59 跳到 02:30。02:00 不可选，结束时间可以选 02:30。"}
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
        结束时间草稿（UTC）{" "}
        <output aria-label="结束时间草稿（UTC）">{draftEnd === undefined ? "—" : new Date(draftEnd).toISOString()}</output>
      </p>
      <p style={{ margin: 0 }}>
        已保存开始时间（UTC）{" "}
        <output aria-label="已保存开始时间（UTC）">{new Date(saved[0]).toISOString()}</output>
      </p>
      <p style={{ margin: 0 }}>
        已保存结束时间（UTC）{" "}
        <output aria-label="已保存结束时间（UTC）">{new Date(saved[1]).toISOString()}</output>
      </p>
    </section>
  );
}
