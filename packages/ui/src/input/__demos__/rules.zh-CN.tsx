import { useState } from "react";
export default function DemoRules() {
  const [normalValue, setNormalValue] = useState("Cedar");
  const [errorOnlyValue, setErrorOnlyValue] =
    useState("超过六个字符后显示错误");
  return (
    <CSpace direction="column">
      <CInput
        value={normalValue}
        onValueChange={(next) => setNormalValue(next ?? "")}
        maxLength={10}
        clearable
        showWordLimit
        placeholder="超出后截断"
      />
      <CInput
        value={errorOnlyValue}
        onValueChange={(next) => setErrorOnlyValue(next ?? "")}
        maxLength={{ length: 6, errorOnly: true }}
        showWordLimit
        placeholder="允许超出，但标记错误"
      />
    </CSpace>
  );
}
