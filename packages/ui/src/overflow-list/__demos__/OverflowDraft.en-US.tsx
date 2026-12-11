import { useState } from "react";

const labels = ["Intake note", "Review note", "Shipping note"];

export default function OverflowDraft() {
  const [wide, setWide] = useState(true);
  const [hidden, setHidden] = useState(0);
  const [notes, setNotes] = useState(["", "", ""]);

  return (
    <CSpace direction="column" block align="stretch" size={12}>
      <div>
        <CButton size="sm" onClick={() => setWide(!wide)}>{wide ? "Narrow list" : "Expand list"}</CButton>
      </div>
      <COverflowList onChange={setHidden} style={{ width: wide ? 440 : 180, maxWidth: "100%" }}
        renderOverflow={({ number }) => <CTag style={{ whiteSpace: "nowrap" }}>+{number}</CTag>}>
        {labels.map((label, index) => (
          <div key={label} style={{ display: "grid", gap: 4, width: 125 }}>
            <span>{label}</span>
            <CInput size="sm" aria-label={label} value={notes[index]} onValueChange={text => {
              const nextText = text ?? "";
              setNotes(current => current.map((note, i) => i === index ? nextText : note));
            }} />
          </div>
        ))}
      </COverflowList>
      <output aria-label="Hidden notes">{hidden}</output>
    </CSpace>
  );
}
