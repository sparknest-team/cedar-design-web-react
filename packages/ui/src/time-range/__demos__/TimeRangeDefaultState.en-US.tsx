import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function TimeRangeDefaultState() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "10:00"]);
  const [open, setOpen] = useState(false);
  const [acceptValue, setAcceptValue] = useState(true);
  const [acceptOpen, setAcceptOpen] = useState(true);
  const [acceptClose, setAcceptClose] = useState(true);
  const [commits, setCommits] = useState(0);
  const [proposal, setProposal] = useState<TimeRangeModelValue>();
  const [openProposal, setOpenProposal] = useState<boolean>();

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>Uncontrolled initial value. No controlled value binding required.</p>
      <CTimeRange defaultValue={["09:00", "10:00"]} format="HH:mm" clearable />
      <p>Controlled value and visibility</p>
      <CCheckbox checked={acceptValue} onValueChange={(next) => setAcceptValue(next === true)}>Accept value updates</CCheckbox>
      <CCheckbox checked={acceptOpen} onValueChange={(next) => setAcceptOpen(next === true)}>Accept expansion updates</CCheckbox>
      <CTimeRange
        value={value}
        open={open}
        format="HH:mm"
        clearable
        onValueChange={(next) => {
          setProposal(next);
          if (acceptValue) setValue(next);
        }}
        onOpenChange={(next) => {
          setOpenProposal(next);
          if (acceptOpen && (next || acceptClose)) setOpen(next);
        }}
        onChange={() => setCommits((count) => count + 1)}
      />
      <span>{value === undefined ? "undefined" : JSON.stringify(value)} / {String(open)}</span>
      <CCheckbox checked={acceptClose} onValueChange={(next) => setAcceptClose(next === true)}>Accept close request</CCheckbox>
      <output aria-label="Commit count">{commits}</output>
      <output aria-label="Controlled proposals">{JSON.stringify({ value: proposal, open: openProposal })}</output>
    </CSpace>
  );
}
