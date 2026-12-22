import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function TimeFieldDefaultState() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
  const [open, setOpen] = useState(false);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>Uncontrolled initial value without controlled state binding</p>
      <CTime aria-label="Uncontrolled time" defaultValue="09:00" format="HH:mm" clearable />
      <p>Controlled value and visibility</p>
      <CTime
        aria-label="Controlled time"
        value={value}
        onValueChange={setValue}
        open={open}
        onOpenChange={setOpen}
        format="HH:mm"
        clearable
      />
      <span>{String(value ?? "")} / {String(open)}</span>
    </CSpace>
  );
}
