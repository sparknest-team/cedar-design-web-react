import { useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import {
  SchedulerError,
  applySchedulerChange,
  diffSchedulerEvents,
  expandSchedulerRecurrences,
  getSchedulerRange,
  setSchedulerRecurrenceException,
  type SchedulerEvent,
  type SchedulerRecurrenceException,
} from "@cedar-design/ui-react/scheduler/core";

const seed = {
  id: "weekly-review",
  title: "Project sync meeting",
  start: "2026-09-07T09:00:00",
  end: "2026-09-07T10:00:00",
  resourceIds: ["design", "dev"],
};
const resources = [
  { id: "design", label: "Xia Lin · Design" },
  { id: "dev", label: "Zhou Chen · Frontend" },
];

const frequencies = [
  { label: "Daily", value: "daily" },
  { label: "Weekly", value: "weekly" },
];

export default function RecurrenceExceptions() {
  const [frequency, setFrequency] = useState<"weekly" | "daily">("weekly");
  const [interval, setInterval] = useState(1);
  const [count, setCount] = useState(12);
  const [exceptions, setExceptions] = useState<SchedulerRecurrenceException[]>(
    [],
  );
  const [standalone, setStandalone] = useState<SchedulerEvent[]>([]);
  const [range, setRange] = useState(() =>
    getSchedulerRange("2026-09-09", "week"),
  );
  const rule = {
    frequency,
    interval,
    count,
    daysOfWeek: frequency === "weekly" ? [1, 3, 5] : undefined,
  };
  const occurrences = expandSchedulerRecurrences(
    [{ event: seed, rule }],
    range,
    { exceptions },
  );
  const originals = new Map(occurrences.map((event) => [event.id, event]));
  const events = [...occurrences, ...standalone];

  function save(next: SchedulerEvent[]) {
    let updatedExceptions = exceptions;
    let updatedStandalone = standalone;
    for (const change of diffSchedulerEvents(events, next)) {
      const original = originals.get(change.event.id);
      if (original) {
        updatedExceptions = setSchedulerRecurrenceException(
          updatedExceptions,
          original,
          change.type === "remove" ? undefined : change.event,
        );
      } else {
        updatedStandalone = applySchedulerChange(updatedStandalone, change);
      }
    }
    setExceptions(updatedExceptions);
    setStandalone(updatedStandalone);
  }

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CSpace direction="column" block>
        <CAlert>
          Recurring meetings appear within the visible range. Editing, moving or
          deleting a card affects one occurrence. New events are independent.
          Changing the rule rebuilds the series and clears its exceptions.
        </CAlert>
        <CSpace wrap>
          <CSelect
            aria-label="Frequency"
            options={frequencies}
            value={frequency}
            onValueChange={(v) => {
              setFrequency(v === "daily" ? "daily" : "weekly");
              setExceptions([]);
            }}
          />
          <CInputNumber
            aria-label="Repeat interval"
            min={1}
            max={12}
            value={interval}
            onValueChange={(v) => {
              setInterval(Number(v) || 1);
              setExceptions([]);
            }}
          />
          <CTag>
            {frequency === "daily"
              ? "days"
              : "weeks (Monday, Wednesday and Friday)"}
          </CTag>
          <CInputNumber
            aria-label="Occurrences"
            min={1}
            max={60}
            value={count}
            onValueChange={(v) => {
              setCount(Number(v) || 1);
              setExceptions([]);
            }}
          />
          <CTag>occurrences</CTag>
          <CButton
            disabled={!exceptions.length}
            onClick={() => setExceptions([])}
          >
            Restore all exceptions
          </CButton>
        </CSpace>
        <CTag>
          {exceptions.length} occurrence exceptions · {standalone.length}{" "}
          independent events
        </CTag>
        <CScheduler
          value={events}
          onValueChange={save}
          resources={resources}
          defaultDate="2026-09-09"
          defaultMode="week"
          onRangeChange={setRange}
          beforeTransaction={({ changes }) => {
            if (
              changes.some(
                (change) =>
                  originals.has(change.event.id) &&
                  change.type !== "remove" &&
                  change.event.start == null,
              )
            )
              throw new SchedulerError(
                "invalid-event",
                "Recurring occurrences need a scheduled time. Delete to cancel this occurrence.",
              );
          }}
          renderEvent={(event) => (
            <>
              {event.title}{" "}
              {originals.has(event.id) && (
                <CTag size="sm">Repeat · This occurrence</CTag>
              )}
            </>
          )}
        />
      </CSpace>
    </CConfigProvider>
  );
}
