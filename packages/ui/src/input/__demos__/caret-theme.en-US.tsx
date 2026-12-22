import { useId, useState, type CSSProperties } from "react";

export default function CaretTheme() {
  const id = useId();
  const [color, setColor] = useState("#16785e");
  const caretStyle = { "--c-input-caret-color": color } as CSSProperties;

  return (
    <div style={{ display: "grid", gap: 12, maxWidth: 360 }}>
      <CRadioGroup
        variant="enclosed"
        size="sm"
        aria-label="Custom color"
        value={color}
        options={[
          { label: "Green", value: "#16785e" },
          { label: "Red", value: "#b93a4b" },
        ]}
        onValueChange={next => setColor(String(next))}
      />
      <div>
        <label htmlFor={id + "-default"}>{"Default caret"}</label>
        <CInput id={id + "-default"} defaultValue={"Inventory code"} />
      </div>
      <div>
        <label htmlFor={id + "-custom"}>{"Custom caret"}</label>
        <CInput id={id + "-custom"} defaultValue="A-102" style={caretStyle} />
      </div>
    </div>
  );
}
