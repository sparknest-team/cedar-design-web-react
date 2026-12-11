import { useState } from "react";

type TimeRangeValue = (string | number | Date | undefined)[] | null | undefined;

export default function TimeRangeTextEntry() {
  const [value, setValue] = useState<TimeRangeValue>(["09:00", "10:00"]);
  const [editable, setEditable] = useState(true);

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={editable} onValueChange={(next) => setEditable(next === true)}>Allow typing times</CCheckbox>
      <p>Press Enter or move focus away to commit, or Escape to revert. Valid times are 08:00–18:00.</p>
      <CTimeRange
        value={value}
        onValueChange={setValue}
        inputEditable={editable}
        format="HH:mm"
        min="08:00"
        max="18:00"
        clearable
      />
      <span>Saved range: <output>{value === undefined ? "undefined" : JSON.stringify(value)}</output></span>
    </CSpace>
  );
}
