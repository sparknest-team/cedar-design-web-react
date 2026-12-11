import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const options = [
  { value: 0, label: "Keep numeric zero" },
  { value: false, label: "Allow false" },
  { value: "", label: "Keep empty string" },
];

export default function FalsyMenuValues() {
  const [last, setLast] = useState("");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CMenu options={options} onSelect={value => setLast(JSON.stringify(value) ?? "—")}>
          <CButton>Choose archive flag</CButton>
        </CMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </CConfigProvider>
  );
}
