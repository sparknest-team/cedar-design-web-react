import { useState } from "react";
export default function DemoRules() {
  const [normalValue, setNormalValue] = useState("Cedar");
  const [errorOnlyValue, setErrorOnlyValue] = useState(
    "Show an error after six characters.",
  );
  return (
    <CSpace direction="column">
      <CInput
        value={normalValue}
        onValueChange={(next) => setNormalValue(next ?? "")}
        maxLength={10}
        clearable
        showWordLimit
        placeholder="Truncate overflow"
      />
      <CInput
        value={errorOnlyValue}
        onValueChange={(next) => setErrorOnlyValue(next ?? "")}
        maxLength={{ length: 6, errorOnly: true }}
        showWordLimit
        placeholder="Allow overflow and flag an error"
      />
    </CSpace>
  );
}
