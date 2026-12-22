import { useState } from "react";
import type { TimeModelValue } from "@cedar-design/ui-react/time";

export default function TimeFieldDefaultState() {
  const [value, setValue] = useState<TimeModelValue>("09:00");
  const [open, setOpen] = useState(false);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>非受控初始值，无需绑定受控状态</p>
      <CTime aria-label="非受控时间" defaultValue="09:00" format="HH:mm" clearable />
      <p>受控值与展开状态</p>
      <CTime
        aria-label="受控时间"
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
