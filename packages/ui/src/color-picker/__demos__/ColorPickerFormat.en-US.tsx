import { useState } from "react";

const formatList = ["hex", "rgb"] as const;

export default function ColorPickerFormat() {
  const [format, setFormat] = useState<"hex" | "rgb">("hex");

  return (
    <CSpace direction="column">
      <CRadioGroup
        aria-label="Color format"
        value={format}
        onValueChange={(next) => setFormat(next === "rgb" ? "rgb" : "hex")}
      >
        {formatList.map((item) => (
          <CRadio key={item} value={item}>
            {item}
          </CRadio>
        ))}
      </CRadioGroup>
      <CColorPicker
        aria-label="Formatted color trigger"
        defaultValue="#00BEBE"
        format={format}
        showText
        hideTrigger={false}
      />
    </CSpace>
  );
}
