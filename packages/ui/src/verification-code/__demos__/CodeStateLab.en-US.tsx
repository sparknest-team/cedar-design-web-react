import { type ComponentRef, useRef, useState } from "react";

const modeOptions = [
  { value: "direct", label: "Direct" },
  { value: "click", label: "Delayed" },
];

export default function SwitchingCodeEditor() {
  const [mode, setMode] = useState<"direct" | "click">("direct");
  const [accept, setAccept] = useState(true);
  const [value, setValue] = useState<string | null>("12");
  const [finished, setFinished] = useState(0);
  const handle = useRef<ComponentRef<typeof CVerificationCode> | null>(null);
  const retained = useRef<ComponentRef<typeof CVerificationCode> | null>(null);
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap align="center" size={12}>
        <CSpace align="center" size={6}>
          <span>Edit mode</span>
          <CSelect
            aria-label="Edit mode"
            value={mode}
            options={modeOptions}
            clearable={false}
            style={{ width: 120 }}
            onValueChange={(next) => setMode(next === "click" ? "click" : "direct")}
          />
        </CSpace>
        <CCheckbox checked={accept} onValueChange={(next) => setAccept(next === true)}>
          Accept updates
        </CCheckbox>
      </CSpace>
      <CSpace wrap size={8}>
        <CButton size="sm" variant="outline" onClick={() => { retained.current = handle.current; }}>
          Keep handle
        </CButton>
        <CButton size="sm" variant="outline" onClick={() => retained.current?.focus(1)}>
          Focus second cell
        </CButton>
      </CSpace>
      <CVerificationCode
        ref={handle}
        aria-label="Pickup credential"
        length={4}
        editMode={mode}
        value={value}
        beforeCommit={() => accept}
        onValueChange={(next) => {
          if (accept) setValue(next);
        }}
        onFinish={() => setFinished((count) => count + 1)}
      />
      <output>Saved {JSON.stringify(value)} · Completions {finished}</output>
    </CSpace>
  );
}
