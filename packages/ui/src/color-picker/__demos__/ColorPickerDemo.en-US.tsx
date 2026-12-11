import { useId, useState } from "react";

export default function BrandColor() {
  const [color, setColor] = useState("#00BEBE");
  const colorHint = useId();
  const paletteId = useId();
  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CColorPicker aria-label="Brand color palette" value={color} onValueChange={setColor} />
      <CColorPicker aria-label="Brand color" hideTrigger={false} value={color}
        onValueChange={setColor} showText showPreset presetColors={["#3C7EFF", "#00B42A", "#FF7D00"]} />
      <p id={colorHint}>Choose a swatch or enter a color value.</p>
      <CColorPicker hideTrigger={false} id={paletteId} role="group" aria-label="Brand color palette"
        aria-describedby={colorHint} value={color} onValueChange={setColor} triggerProps={{unmountOnClose: false}}
        showPreset presetColors={["#3C7EFF", "#00B42A", "#FF7D00"]}>
        {({ describedBy }) =>
          <CButton aria-controls={paletteId} aria-describedby={describedBy}>Edit brand swatch</CButton>}
      </CColorPicker>
      <p>Current color <output>{color}</output></p>
    </CSpace>
  );
}
