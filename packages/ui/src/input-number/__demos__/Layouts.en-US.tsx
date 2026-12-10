import { useState } from "react";

export default function Layouts() {
  const [embed, setEmbed] = useState<number | null | undefined>(1);
  const [button, setButton] = useState<number | null | undefined>(1);
  const [input, setInput] = useState<number | null | undefined>(1);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        Embedded controls
        <CInputNumber value={embed} onValueChange={setEmbed} mode="embed" />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        Left and right buttons (touch-friendly)
        <CInputNumber value={button} onValueChange={setButton} mode="button" />
      </label>
      <label style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        Input only
        <CInputNumber value={input} onValueChange={setInput} mode="input" />
      </label>
      <p>
        Long-press the button. Inside the input use ↑ / ↓ Step, Enter or blur to
        submit.
      </p>
    </div>
  );
}
