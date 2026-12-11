import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function TimeNoConfirm() {
  const [value, setValue] = useState<TimeValue>();
  return <CTime aria-label="Select time without confirmation" value={value} onValueChange={setValue} style={{ width: 200 }} disableConfirm />;
}
