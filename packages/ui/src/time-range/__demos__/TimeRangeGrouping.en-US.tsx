import { useState } from "react";

type Range = (string | number | Date | undefined)[] | null | undefined;

export default function TimeRangeGrouping() {
  const [grouping, setGrouping] = useState<"part" | "endpoint">("part");
  const [value, setValue] = useState<Range>(["09:00", "18:00"]);

  return <section style={{ display: "grid", gap: 12, maxWidth: 480 }}>
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
      <CButton size="sm" variant={grouping === "part" ? "tonal" : "text"}
        aria-pressed={grouping === "part"} onClick={() => setGrouping("part")}>Paired time columns</CButton>
      <CButton size="sm" variant={grouping === "endpoint" ? "tonal" : "text"}
        aria-pressed={grouping === "endpoint"} onClick={() => setGrouping("endpoint")}>By endpoint</CButton>
    </div>
    <CTimeRange editMode="direct" format="HH:mm" step={{ minute: 15 }}
      placeholder={["Shift start", "Shift end"]} rangeGrouping={grouping}
      value={value} onValueChange={setValue} />
    <p>Saved range{" "}<output aria-label="Saved range">{value?.length ? value.join(" – ") : "—"}</output></p>
  </section>;
}
