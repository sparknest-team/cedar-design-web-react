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
      ? dates.map((date) => date?.toLocaleTimeString("en-US"))
      : dates?.toLocaleTimeString("en-US");
    const detail = JSON.stringify({ event, value: next ?? null, time: time ?? null });
    setEvents((previous) => [{ id: (previous[0]?.id ?? 0) + 1, detail }, ...previous].slice(0, 5));
  }

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>Read-only: focusable, not editable</CCheckbox>
      <CCheckbox checked={disabled} onValueChange={(next) => setDisabled(next === true)}>Disabled: releases focus</CCheckbox>
      <CCheckbox checked={immediate} onValueChange={(next) => setImmediate(next === true)}>Commit immediately on selection</CCheckbox>
      <p>Select records the draft and change records the commit. Cancel keeps the model; clear commits undefined.</p>
      <CTimeRange
        placeholder={["Start time", "End time"]}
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
      <span>Model: <output>{JSON.stringify(value) ?? "undefined"}</output></span>
      <CButton variant="outline" onClick={() => setValue(["15:30", "18:00"])}>Replace model externally</CButton>
      <small>External replacement updates display without emitting select or change.</small>
      {events.map((event) => (
        <div key={event.id} style={{ overflowWrap: "anywhere" }}>{event.detail}</div>
      ))}
    </CSpace>
  );
}
