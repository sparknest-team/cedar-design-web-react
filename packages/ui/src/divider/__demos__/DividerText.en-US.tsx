import { useState } from "react";
export default function DividerText() {
  const [rtl, setRtl] = useState(false);
  return (
    <div>
      <CCheckbox
        checked={rtl}
        onValueChange={(value) => setRtl(Boolean(value))}
      >
        RTL
      </CCheckbox>
      <div dir={rtl ? "rtl" : "ltr"}>
        <CDivider textAlign="start" description="Start" />
        <CDivider description="Center" />
        <CDivider textAlign="end" description="End" />
      </div>
    </div>
  );
}
