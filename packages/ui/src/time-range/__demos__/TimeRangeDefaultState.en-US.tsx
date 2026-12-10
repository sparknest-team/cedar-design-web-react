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
      <p>Uncontrolled initial value without binding a controlled value</p>
      <CTimeRange aria-label="Uncontrolled time range" editMode="direct" format="HH:mm" clearable defaultValue={initialValue} />
      <p>Controlled value and visibility</p>
      <CCheckbox checked={acceptValue} onValueChange={(next) => setAcceptValue(next === true)}>Accept value updates</CCheckbox>
      <CCheckbox checked={acceptOpen} onValueChange={(next) => setAcceptOpen(next === true)}>Accept open requests</CCheckbox>
      <CCheckbox checked={acceptClose} onValueChange={(next) => setAcceptClose(next === true)}>Accept close requests</CCheckbox>
      <CTimeRange
        aria-label="Controlled time range"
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
      <div>Accepted state: <output aria-label="Accepted state">{JSON.stringify({ value, open })}</output></div>
      <div>Latest request: <output aria-label="Latest request">{JSON.stringify({ value: proposedValue ?? null, open: proposedOpen ?? null })}</output></div>
      <div>Change notifications: <output aria-label="Change notifications">{changes}</output></div>
    </CSpace>
  );
}
