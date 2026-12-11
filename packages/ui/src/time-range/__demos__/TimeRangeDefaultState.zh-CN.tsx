import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

const initialValue = ["09:00", "10:00"];

export default function TimeRangeDefaultState() {
  const [value, setValue] = useState<TimeRangeModelValue>(initialValue);
  const [open, setOpen] = useState(false);
  const [acceptValue, setAcceptValue] = useState(true);
  const [acceptOpen, setAcceptOpen] = useState(true);
  const [acceptClose, setAcceptClose] = useState(true);
  const [proposedValue, setProposedValue] = useState<TimeRangeModelValue>();
  const [proposedOpen, setProposedOpen] = useState<boolean>();
  const [changes, setChanges] = useState(0);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>非受控初始值，无需绑定受控 value</p>
      <CTimeRange aria-label="非受控时段" editMode="direct" format="HH:mm" clearable defaultValue={initialValue} />
      <p>受控值与展开状态</p>
      <CCheckbox checked={acceptValue} onValueChange={(next) => setAcceptValue(next === true)}>接受值更新</CCheckbox>
      <CCheckbox checked={acceptOpen} onValueChange={(next) => setAcceptOpen(next === true)}>接受打开请求</CCheckbox>
      <CCheckbox checked={acceptClose} onValueChange={(next) => setAcceptClose(next === true)}>接受关闭请求</CCheckbox>
      <CTimeRange
        aria-label="受控时段"
        editMode="direct"
        openTriggerTarget="icon"
        format="HH:mm"
        clearable
        value={value}
        open={open}
        emptyValue={[]}
        onValueChange={(next) => {
          setProposedValue(next);
          if (acceptValue) setValue(next);
        }}
        onOpenChange={(next) => {
          setProposedOpen(next);
          if (next ? acceptOpen : acceptClose) setOpen(next);
        }}
        onChange={() => setChanges((count) => count + 1)}
      />
      <div>已接受状态：<output aria-label="已接受状态">{JSON.stringify({ value, open })}</output></div>
      <div>最近请求：<output aria-label="最近请求">{JSON.stringify({ value: proposedValue ?? null, open: proposedOpen ?? null })}</output></div>
      <div>变更通知次数：<output aria-label="变更通知次数">{changes}</output></div>
    </CSpace>
  );
}
