import { useState } from "react";

const map =
  "data:image/svg+xml," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 80"><rect width="120" height="80" fill="#e1f3ec"/><path d="M10 65h45V20h50" stroke="#266050" stroke-width="5" fill="none"/></svg>',
  );

const sampleItems = [
  { uid: "example", name: "Route map.svg", type: "image/svg+xml", url: map, status: "success" as const, percent: 100 },
];

export default function TriggerPosition() {
  const [before, setBefore] = useState(false);
  const [rtl, setRtl] = useState(false);
  return (
    <CSpace direction="column" size={12}>
      <CSpace wrap size={12}>
        <CCheckbox checked={before} onValueChange={(next) => setBefore(next === true)}>
          Put the picker before the list
        </CCheckbox>
        <CCheckbox checked={rtl} onValueChange={(next) => setRtl(next === true)}>
          Read from right to left
        </CCheckbox>
      </CSpace>
      <div dir={rtl ? "rtl" : "ltr"}>
        <CUpload
          aria-label="Expense attachments"
          defaultValue={sampleItems}
          triggerPosition={before ? "before" : "after"}
          multiple
          autoUpload={false}
        />
      </div>
    </CSpace>
  );
}
