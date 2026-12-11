import { useState } from "react";

export default function TimeBounds() {
  const [value, setValue] = useState(["10:30:38", "10:31:02"]);
  const [narrow, setNarrow] = useState(false);
  const options = {
    format: "HH:mm:ss",
    min: narrow ? "10:30:40" : "10:30:38",
    max: "10:31:02",
  };

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <p>包含边界：10:30:38–10:31:02。收紧边界不会改写已有模型，但越界值无法确认。</p>
      <CCheckbox checked={narrow} onValueChange={(next) => setNarrow(next === true)}>
        将下限调整为 10:30:40
      </CCheckbox>
      <CTimeRange
        {...options}
        placeholder={["开始时间", "结束时间"]}
        editMode="direct"
        inputEditable
        clearable={false}
        value={value}
        onValueChange={(next) => {
          if (next?.every((part): part is string => typeof part === "string")) setValue(next);
        }}
      />
      <CTimeRangePicker
        {...options}
        value={value}
        onValueChange={setValue}
        disableConfirm={false}
      />
      <p>已提交值：<output>{JSON.stringify(value)}</output></p>
    </CSpace>
  );
}
