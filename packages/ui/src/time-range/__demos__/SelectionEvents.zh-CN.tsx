import { useState } from "react";
import type { TimeRangeModelValue } from "@cedar-design/ui-react/time-range";

export default function SelectionEvents() {
  const [value, setValue] = useState<TimeRangeModelValue>(["09:00", "18:00"]);
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [immediate, setImmediate] = useState(false);
  const [events, setEvents] = useState<{ id: number; detail: string }[]>([]);

  function record(event: string, next?: TimeRangeModelValue | boolean, dates?: Date | (Date | undefined)[]) {
    const time = Array.isArray(dates)
      ? dates.map((date) => date?.toLocaleTimeString("zh-CN"))
      : dates?.toLocaleTimeString("zh-CN");
    const detail = JSON.stringify({ event, value: next ?? null, time: time ?? null });
    setEvents((previous) => [{ id: (previous[0]?.id ?? 0) + 1, detail }, ...previous].slice(0, 5));
  }

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>只读：可聚焦，不可修改</CCheckbox>
      <CCheckbox checked={disabled} onValueChange={(next) => setDisabled(next === true)}>禁用：释放焦点，不可修改</CCheckbox>
      <CCheckbox checked={immediate} onValueChange={(next) => setImmediate(next === true)}>选择后立即提交</CCheckbox>
      <p>select 记录草稿，change 记录提交；取消不改模型，清除返回 undefined。</p>
      <CTimeRange
        placeholder={["开始时间", "结束时间"]}
        value={value}
        onValueChange={setValue}
        editMode="direct"
        format="HH:mm"
        clearable
        readOnly={readOnly}
        disabled={disabled}
        disableConfirm={immediate}
        onSelect={(next, dates) => record("select", next, dates)}
        onChange={(next, dates) => record("change", next, dates)}
        onClear={() => record("clear")}
        onClick={() => record("click")}
        onOpenChange={(open) => record("open-change", open)}
        onFocus={() => record("focus")}
        onBlur={() => record("blur")}
      />
      <span>模型：<output>{JSON.stringify(value) ?? "undefined"}</output></span>
      <CButton variant="outline" onClick={() => setValue(["15:30", "18:00"])}>从外部替换模型</CButton>
      <small>外部替换会更新反显，不触发 select 或 change。</small>
      {events.map((event) => (
        <div key={event.id} style={{ overflowWrap: "anywhere" }}>{event.detail}</div>
      ))}
    </CSpace>
  );
}
