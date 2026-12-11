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
        placeholder="输入、换行并失焦以观察事件"
        onInput={(e) => setLatest("input: " + e.currentTarget.value)}
        onCommit={(next) => setLatest("onCommit: " + next)}
        onKeyDown={() => setLatest("keydown")}
        onClear={() => setLatest("clear")}
        onBlur={() => setLatest("blur")}
      />
      <span>最近事件：{latest || "-"}</span>
    </CSpace>
  );
}
