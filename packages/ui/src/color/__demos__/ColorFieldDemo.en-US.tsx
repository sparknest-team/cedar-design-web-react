import { useState } from "react";

export default function LabelColor() {
  const [color, setColor] = useState<string | null | undefined>("#3C7EFF");
  return (
    <section>
      <CColor aria-label="Label color" value={color} onValueChange={setColor} editMode="click"
        showText showPreset presetColors={["#3C7EFF", "#00B42A", "#FF7D00"]} />
      <p>Saved color <output>{color}</output></p>
    </section>
  );
}
