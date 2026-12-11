"use client";

import { useMemo, type ReactNode } from "react";
import { Empty } from "../empty";
import {
  addSchedulerDays, isSchedulerEventInRange, schedulerDate, schedulerDateKey,
  type SchedulerEvent, type SchedulerResource,
} from "./core";
import type { SchedulerMessages } from "./locale";

interface AgendaViewProps {
  days: readonly Date[];
  events: readonly SchedulerEvent[];
  resources: readonly SchedulerResource[];
  locale: string;
  messages: SchedulerMessages;
  disabled?: boolean;
  selectionMode?: boolean;
  selectedKeys?: readonly string[];
  onSelect: (event: SchedulerEvent) => void;
  renderEvent?: (event: SchedulerEvent) => ReactNode;
  renderEmpty?: () => ReactNode;
}

export function AgendaView({
  days, events, resources, locale, messages, disabled, selectionMode, selectedKeys = [],
  onSelect, renderEvent, renderEmpty,
}: AgendaViewProps) {
  const groups = useMemo(() => days.map(day => {
    const range = { start: day, end: addSchedulerDays(day, 1) };
    return { day, items: events.filter(event => isSchedulerEventInRange(event, range)) };
  }).filter(group => group.items.length), [days, events]);
  const resourceLabels = useMemo(() => new Map(resources.map(item => [item.id, item.label])), [resources]);
  const dayFormat = useMemo(() => new Intl.DateTimeFormat(locale, {
    weekday: "short", month: "short", day: "numeric",
  }), [locale]);
  const timeFormat = useMemo(() => new Intl.DateTimeFormat(locale, {
    hour: "2-digit", minute: "2-digit", hour12: false,
  }), [locale]);

  function eventText(event: SchedulerEvent) {
    const time = event.allDay ? messages.allDay : event.start == null ? "" : timeFormat.format(schedulerDate(event.start));
    const labels = event.resourceIds?.map(id => resourceLabels.get(id) ?? id).join(", ") || messages.unassigned;
    return [time, event.title].filter(Boolean).join(" ") + " · " + labels;
  }

  return <div className="c-scheduler__agenda">
    {groups.length === 0 && (renderEmpty ? renderEmpty() : <Empty description={messages.empty} />)}
    {groups.map(({ day, items }) => <section key={schedulerDateKey(day)} className="c-scheduler__agenda-day">
      <h3>{dayFormat.format(day)}</h3>
      {items.map(event => {
        const selected = selectionMode && selectedKeys.includes(event.id);
        return <div key={event.id} className={selected ? "c-scheduler__event c-scheduler__event--selected" : "c-scheduler__event"}>
          <button type="button" className="c-scheduler__event-button" disabled={disabled}
            aria-pressed={selectionMode ? !!selected : undefined} onClick={() => onSelect(event)}>
            {event.milestone && <span aria-hidden="true">◆ </span>}
            {renderEvent ? renderEvent(event) : eventText(event)}
          </button>
        </div>;
      })}
    </section>)}
  </div>;
}
