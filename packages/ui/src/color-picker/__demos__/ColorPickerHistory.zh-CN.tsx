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
        接受颜色更新
      </CCheckbox>
      <CColorPicker aria-label="历史与预设颜色" value={color} format="hex"
        showPreset presetColors={presets} showHistory historyColors={history}
        onChange={next => {
          setRequested(next);
          if (!accept) return;
          setColor(next);
          setHistory(previous => [next, ...previous.filter(item => item !== next)].slice(0, 6));
        }} />
      <p style={{ margin: 0 }}>当前颜色 <output aria-label="当前颜色">{color}</output></p>
      <p style={{ margin: 0 }}>最近请求的颜色 <output aria-label="最近请求的颜色">{requested || "—"}</output></p>
    </CSpace>
  );
}
