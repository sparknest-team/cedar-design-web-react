import { useState } from "react";

export default function ColorPickerFormat() {
  const [format, setFormat] = useState<"hex" | "rgb">("hex");
  const [disableAlpha, setDisableAlpha] = useState(false);
  const [recent, setRecent] = useState("");

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CSpace wrap align="center" size={12}>
        <span>输出格式</span>
        <CRadioGroup
          variant="enclosed"
          size="sm"
          aria-label="输出格式"
          value={format}
          options={[{ label: "Hex", value: "hex" }, { label: "RGB", value: "rgb" }]}
          onValueChange={next => setFormat(next === "rgb" ? "rgb" : "hex")}
        />
        <CCheckbox checked={disableAlpha} onValueChange={next => setDisableAlpha(next === true)}>
          隐藏透明度通道
        </CCheckbox>
      </CSpace>
      <CColorPicker aria-label="颜色通道" defaultValue="#3C7EFF80"
        format={format} disabledAlpha={disableAlpha} onChange={setRecent} />
      <p style={{ margin: 0 }}>最近颜色变化 <output>{recent || "—"}</output></p>
    </CSpace>
  );
}
