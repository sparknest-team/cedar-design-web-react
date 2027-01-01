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
      <CCheckbox checked={readOnly} onChange={(next) => setReadOnly(next === true)}>Read-only: focus allowed, edits blocked</CCheckbox>
      <CCheckbox checked={disabled} onChange={(next) => setDisabled(next === true)}>Disabled: focus released, edits blocked</CCheckbox>
      <CCheckbox checked={immediate} onChange={(next) => setImmediate(next === true)}>Commit immediately on selection</CCheckbox>
      <p>select records the draft, change records the submission. Cancel keeps the model. Clearing returns undefined.</p>
      <CTimeRange
        value={value}
        disableConfirm={immediate}
        readOnly={readOnly}
        disabled={disabled}
        format="HH:mm"
        clearable
        onSelect={(next, dates) => record("select", next, dates)}
        onChange={(next, dates) => {
          setValue(next);
          record("change", next, dates);
        }}
        onClear={() => record("clear")}
        onClick={() => record("click")}
        onOpenChange={(open) => record("open-change", open)}
        onFocus={() => record("focus")}
        onBlur={() => record("blur")}
      />
      <span>Model: {value === undefined ? "undefined" : JSON.stringify(value)}</span>
      <CButton variant="outline" onClick={() => setValue(["15:30", "18:00"])}>Replace model externally</CButton>
      <small>Replacing the value updates the display without triggering select or change.</small>
      {events.map((event) => (
        <div key={event.id} style={{ overflowWrap: "anywhere" }}>{event.detail}</div>
      ))}
    </CSpace>
  );
}
