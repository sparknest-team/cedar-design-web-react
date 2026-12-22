import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <CMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}
      renderReference={({ bindReference }) => (
        <CSpace wrap size={8}>
          <CButton size="sm" onClick={() => setFormat("CSV")}>Reset format</CButton>
          <CButton size="sm" {...bindReference()}>Export format</CButton>
        </CSpace>
      )} />
    <output>Selected format {format}</output>
  </section>;
}
