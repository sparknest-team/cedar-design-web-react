import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function TimeNoConfirm() {
  const [value, setValue] = useState<TimeValue>();
  return <CTime aria-label="跳过确认选择时间" value={value} onValueChange={setValue} style={{ width: 200 }} disableConfirm />;
}
