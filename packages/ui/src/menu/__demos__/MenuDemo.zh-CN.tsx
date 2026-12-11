import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <CMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}
      renderReference={({ bindReference }) => (
        <div>
          <button type="button" onClick={() => setFormat("CSV")}>重置格式</button>
          <button type="button" {...bindReference()}>导出格式</button>
        </div>
      )} />
    <output>已选格式 {format}</output>
  </section>;
}
