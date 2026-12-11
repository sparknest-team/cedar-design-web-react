import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const options = [
  { value: "csv", label: "CSV" },
  { value: "pdf", label: "PDF" },
  { value: "tsv", label: "TSV", disabled: true },
];

export default function SelectedFileFormat() {
  const [last, setLast] = useState("");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <div>
        <CMenu defaultValue="csv" options={options} hideOnSelect={false}
          onSelect={value => setLast(String(value))}>
          <CButton>Pick export format</CButton>
        </CMenu>
        <output aria-live="polite">{last}</output>
      </div>
    </CConfigProvider>
  );
}
