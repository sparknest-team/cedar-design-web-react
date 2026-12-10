import { useState } from "react";

const presets = ["#3C7EFF", "#FF7D00", "#0F08"];

export default function ColorPickerHistory() {
  const [color, setColor] = useState("#3C7EFF");
  const [history, setHistory] = useState(["rgba(0, 255, 0, 0.25)", "#0000FF80"]);
  const [accept, setAccept] = useState(true);
  const [requested, setRequested] = useState("");

  return (
    <CSpace direction="column" align="flex-start" size={12}>
      <CCheckbox checked={accept} onValueChange={next => setAccept(next === true)}>
        Accept color changes
      </CCheckbox>
      <CColorPicker aria-label="Saved and preset colors" value={color} format="hex"
        showPreset presetColors={presets} showHistory historyColors={history}
        onChange={next => {
          setRequested(next);
          if (!accept) return;
          setColor(next);
          setHistory(previous => [next, ...previous.filter(item => item !== next)].slice(0, 6));
        }} />
      <p style={{ margin: 0 }}>Selected color <output aria-label="Selected color">{color}</output></p>
      <p style={{ margin: 0 }}>Last proposed color <output aria-label="Last proposed color">{requested || "—"}</output></p>
    </CSpace>
  );
}
