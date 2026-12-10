import { useMemo, type ReactNode } from "react";
import { schedulerDate, type SchedulerEvent } from "./core";
import type { SchedulerMessages } from "./locale";

export function PreviewContent({ event, locale, messages, renderEvent }: {
  event: SchedulerEvent;
  locale: string;
  messages: SchedulerMessages;
  renderEvent?: (event: SchedulerEvent) => ReactNode;
}) {
  const time = useMemo(() => new Intl.DateTimeFormat(locale, { hour: "2-digit", minute: "2-digit", hour12: false }), [locale]);
  const title = event.title.trim() || messages.newEvent;
  const start = event.start == null ? undefined : schedulerDate(event.start);
  const end = event.end == null ? undefined : schedulerDate(event.end);
  const interval = start && end && Number.isFinite(+start) && Number.isFinite(+end)
    ? event.allDay ? messages.allDay : time.format(start) + " – " + time.format(end)
    : "";
  return <>{renderEvent ? renderEvent({ ...event, title }) : title}
    <span className="c-scheduler__preview-time">{interval}</span></>;
}
