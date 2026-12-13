import { useState } from "react";

export default function ColorPickerFormat() {
  const [format, setFormat] = useState<"hex" | "rgb">("hex");
  const [disableAlpha, setDisableAlpha] = useState(false);
  const [recent, setRecent] = useState("");

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <span>Output format</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="Output format"
          value={format}
          options={[{ label: "Hex", value: "hex" }, { label: "RGB", value: "rgb" }]}
          onValueChange={next => setFormat(next === "rgb" ? "rgb" : "hex")}
        />
        <CCheckbox checked={disableAlpha} onValueChange={next => setDisableAlpha(next === true)}>
          Hide the opacity channel
        </CCheckbox>
      </CSpace>
      <CColorPicker aria-label="Color channels" defaultValue="#3C7EFF80"
        format={format} disabledAlpha={disableAlpha} onChange={setRecent} />
      <p style={{ margin: 0 }}>Last color change <output>{recent || "—"}</output></p>
    </CSpace>
  );
}
