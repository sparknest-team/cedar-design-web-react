import { useState } from "react";

type TimeValue = string | number | Date | null | undefined;

export default function SelectionEvents() {
  const [value, setValue] = useState<TimeValue>("09:00");
  const [readOnly, setReadOnly] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [immediate, setImmediate] = useState(false);
  const [events, setEvents] = useState<{ id: number; detail: string }[]>([]);

  function record(event: string, next?: TimeValue | boolean, dates?: Date | (Date | undefined)[]) {
    const time = Array.isArray(dates)
      ? dates.map((date) => date?.toLocaleTimeString("en-US"))
      : dates?.toLocaleTimeString("en-US");
    const detail = JSON.stringify({ event, value: next ?? null, time: time ?? null });
    setEvents((previous) => [{ id: (previous[0]?.id ?? 0) + 1, detail }, ...previous].slice(0, 5));
  }

  return (
    <CSpace direction="column" size={12} style={{ width: "100%" }}>
      <CCheckbox checked={readOnly} onValueChange={(next) => setReadOnly(next === true)}>Read-only: focusable, not editable</CCheckbox>
      <CCheckbox checked={disabled} onValueChange={(next) => setDisabled(next === true)}>Disabled: releases focus, not editable</CCheckbox>
      <CCheckbox checked={immediate} onValueChange={(next) => setImmediate(next === true)}>Commit immediately on selection</CCheckbox>
      <p>onSelect records the draft and onChange records commits; cancelling keeps the model, and clearing returns undefined.</p>
      <CTime
        aria-label="Pickup time"
        placeholder="Pickup time"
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
      <span>Model: <output>{value === undefined ? "undefined" : String(value)}</output></span>
      <CButton variant="outline" onClick={() => setValue("15:30")}>Replace model externally</CButton>
      <small>External updates refresh the displayed text without firing onSelect or onChange.</small>
      {events.map((event) => (
        <div key={event.id} style={{ overflowWrap: "anywhere" }}>{event.detail}</div>
      ))}
    </CSpace>
  );
}
