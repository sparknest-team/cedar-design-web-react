import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <CMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}
      renderReference={({ bindReference }) => (
        <CSpace wrap size={8}>
          <CButton size="sm" onClick={() => setFormat("CSV")}>重置格式</CButton>
          <CButton size="sm" {...bindReference()}>导出格式</CButton>
        </CSpace>
      )} />
    <output>已选格式 {format}</output>
  </section>;
}
