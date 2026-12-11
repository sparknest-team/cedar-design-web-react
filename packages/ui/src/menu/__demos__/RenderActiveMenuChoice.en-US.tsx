import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const options = [
  { value: "csv", label: "CSV" },
  { value: "pdf", label: "PDF" },
  { value: "tsv", label: "TSV", disabled: true },
];

export default function RenderActiveMenuChoice() {
  const [format, setFormat] = useState("csv");
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CMenu modelValue={format} options={options} hideOnSelect={false}
        onModelValueChange={value => setFormat(String(value))}
        optionLabel={({ active, option }) => (
          <span style={{ fontWeight: active ? 700 : 400 }}>{String(option.label)}</span>
        )} optionExtra={({ active }) => active ? "Current" : undefined}>
        <CButton>Export format</CButton>
      </CMenu>
    </CConfigProvider>
  );
}
