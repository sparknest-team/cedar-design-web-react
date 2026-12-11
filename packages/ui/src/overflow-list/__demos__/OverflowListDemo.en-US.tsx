import { useState } from "react";
export default function Departments() {
  const [wide, setWide] = useState(false);
  const [from, setFrom] = useState<"start" | "end">("end");
  const [fullLabel, setFullLabel] = useState(false);
  const [hidden, setHidden] = useState(0);
  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <CSpace wrap align="center" size={12}>
        <CButton size="sm" onClick={() => setWide(!wide)}>
          Resize list
        </CButton>
        <CButton
          size="sm"
          onClick={() => setFrom(from === "end" ? "start" : "end")}
        >
          Switch collapse direction
        </CButton>
        <CCheckbox
          checked={fullLabel}
          onValueChange={(next) => setFullLabel(next === true)}
        >
          Show full count label
        </CCheckbox>
      </CSpace>
      <COverflowList
        from={from}
        onChange={setHidden}
        style={{ width: wide ? 440 : 238, maxWidth: "100%" }}
        renderOverflow={({ number }) => (
          <CTag style={{ whiteSpace: "nowrap" }}>
            {fullLabel ? <>{number} more departments</> : <>+{number}</>}
          </CTag>
        )}
      >
        {["Design", "Engineering", "Testing", "Operations"].map((name) => (
          <CTag key={name} style={{ width: 92, justifyContent: "center" }}>
            {name}
          </CTag>
        ))}
      </COverflowList>
      <output>Hidden {hidden}</output>
    </CSpace>
  );
}
