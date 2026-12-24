import { useState } from "react";

export default function ColorPickerHistory() {
  const [history, setHistory] = useState(["#00BEBE"]);

  const addHistory = (visible: boolean, color: string) => {
    if (!visible) {
      setHistory((previous) => [color, ...previous.filter((item) => item !== color)]);
    }
  };

  return (
    <CColorPicker
      aria-label="预设颜色和历史颜色"
      defaultValue="#00BEBE"
      historyColors={history}
      showHistory
      showPreset
      onOpenChange={addHistory}
    />
  );
}
