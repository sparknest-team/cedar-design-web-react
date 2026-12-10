import { useState } from "react";

export default function ExportMenu() {
  const [format, setFormat] = useState("CSV");
  return <section>
    <CMenu modelValue={format} options={[
      {label:"CSV", value:"CSV"}, {label:"PDF", value:"PDF"}
    ]} onSelect={value => setFormat(String(value))}
      renderReference={({ bindReference }) => (
        <div>
          <button type="button" onClick={() => setFormat("CSV")}>Reset format</button>
          <button type="button" {...bindReference()}>Export format</button>
        </div>
      )} />
    <output>Selected format {format}</output>
  </section>;
}
