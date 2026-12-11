import { useRef, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";

const initial: SchedulerEvent[] = [{
  id: "handover", title: "Dock handover",
  start: "2026-06-09T08:00", end: "2026-06-09T09:00",
}];

export default function SchedulerSaveRetry() {
  const [events, setEvents] = useState(initial);
  const [notice, setNotice] = useState("");
  const attempts = useRef(0);
  return (
    <CConfigProvider locale={cedarEnUS}>
      <CScheduler defaultDate="2026-06-09" defaultMode="agenda" value={events}
        onValueChange={setEvents}
        beforeTransaction={async () => {
          setNotice("");
          await new Promise<void>(resolve => window.setTimeout(resolve, 250));
          if (++attempts.current === 1) throw new Error("The schedule server is unavailable. Try saving again.");
        }}
        onTransactionError={reason => setNotice(reason instanceof Error ? reason.message : String(reason))}
        onTransaction={() => setNotice("Schedule saved")} />
      <p role="status">{notice}</p>
    </CConfigProvider>
  );
}
