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
        <CDivider textAlign="start" description="起点" />
        <CDivider description="居中" />
        <CDivider textAlign="end" description="终点" />
      </div>
    </div>
  );
}
