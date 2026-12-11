import { useState } from "react";

export default function SaveActions() {
  const [result, setResult] = useState("");
  return (
    <CSpace align="center" size={12}>
      <CSplitButton onClick={() => setResult("Saved")}
        content={<CMenuOption value="copy">Save a copy</CMenuOption>}
        onSelect={value => { if (value === "copy") setResult("Copy saved"); }}>
        Save
      </CSplitButton>
      <output>{result}</output>
    </CSpace>
  );
}
