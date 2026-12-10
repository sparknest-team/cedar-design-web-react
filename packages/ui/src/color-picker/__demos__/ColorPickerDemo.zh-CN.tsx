import { useId, useState } from "react";

export default function BrandColor() {
  const [color, setColor] = useState("#00BEBE");
  const colorHint = useId();
  const paletteId = useId();
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CColorPicker aria-label="品牌调色板" value={color} onValueChange={setColor} />
      <CColorPicker aria-label="品牌颜色" hideTrigger={false} value={color}
        onValueChange={setColor} showText showPreset presetColors={["#3C7EFF", "#00B42A", "#FF7D00"]} />
      <p id={colorHint}>可以选择预设色，也可以输入颜色值。</p>
      <CColorPicker hideTrigger={false} id={paletteId} role="group" aria-label="品牌调色面板"
        aria-describedby={colorHint} value={color} onValueChange={setColor} triggerProps={{unmountOnClose: false}}
        showPreset presetColors={["#3C7EFF", "#00B42A", "#FF7D00"]}>
        {({ describedBy }) =>
          <CButton aria-controls={paletteId} aria-describedby={describedBy}>编辑品牌色样</CButton>}
      </CColorPicker>
      <p>当前颜色 <output>{color}</output></p>
    </CSpace>
  );
}
