import { useState } from "react";

export default function TimeBounds() {
  const [value, setValue] = useState("10:30:38");
  const [narrow, setNarrow] = useState(false);
  const options = {
    format: "HH:mm:ss",
    min: narrow ? "10:30:40" : "10:30:38",
    max: "10:31:02",
  };

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>Both bounds are inclusive (10:30:38–10:31:02). Tightening the bounds keeps the committed value; the next commit must meet the new limits.</p>
      <CCheckbox checked={narrow} onValueChange={(next) => setNarrow(next === true)}>
        Move the minimum to 10:30:40
      </CCheckbox>
      <CTime
        {...options}
        aria-label="Time field"
        editMode="direct"
        inputEditable
        clearable={false}
        value={value}
        onValueChange={(next) => {
          if (typeof next === "string") setValue(next);
        }}
      />
      <CTimePicker
        {...options}
        value={value}
        onValueChange={setValue}
        disableConfirm={false}
      />
      <p>Committed value: <output>{JSON.stringify(value)}</output></p>
    </CSpace>
  );
}
