import { useState } from "react";

export default function SaveActions() {
  const [result, setResult] = useState("");
  return (
    <CSpace align="center" size={12}>
      <CSplitButton onClick={() => setResult("已保存")}
        content={<CMenuOption value="copy">另存副本</CMenuOption>}
        onSelect={value => { if (value === "copy") setResult("已保存副本"); }}>
        保存
      </CSplitButton>
      <output>{result}</output>
    </CSpace>
  );
}
