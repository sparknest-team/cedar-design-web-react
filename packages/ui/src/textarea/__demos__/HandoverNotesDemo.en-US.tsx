import { useState } from "react";
export default function TextareaInteraction() {
  const [value, setValue] = useState<string | null>("Cedar"),
    [latest, setLatest] = useState("");
  return (
    <CSpace direction="column" size="lg" block>
      <CTextarea
        value={value}
        onValueChange={setValue}
        clearable
        placeholder="Type, insert a line break and leave the field to see the events."
        onInput={(e) => setLatest("input: " + e.currentTarget.value)}
        onCommit={(next) => setLatest("onCommit: " + next)}
        onKeyDown={() => setLatest("keydown")}
        onClear={() => setLatest("clear")}
        onBlur={() => setLatest("blur")}
      />
      <span>Recent events: {latest || "-"}</span>
    </CSpace>
  );
}
