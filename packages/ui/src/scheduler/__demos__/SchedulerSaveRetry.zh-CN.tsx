import { useRef, useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent } from "@cedar-design/ui-react/scheduler";

const initial: SchedulerEvent[] = [{
  id: "handover", title: "码头交接",
  start: "2026-06-09T08:00", end: "2026-06-09T09:00",
}];

export default function SchedulerSaveRetry() {
  const [events, setEvents] = useState(initial);
  const [notice, setNotice] = useState("");
  const attempts = useRef(0);
  return (
    <CConfigProvider locale={cedarZhCN}>
      <CScheduler defaultDate="2026-06-09" defaultMode="agenda" value={events}
        onValueChange={setEvents}
        beforeTransaction={async () => {
          setNotice("");
          await new Promise<void>(resolve => window.setTimeout(resolve, 250));
          if (++attempts.current === 1) throw new Error("排期服务暂时不可用，请再次保存。");
        }}
        onTransactionError={reason => setNotice(reason instanceof Error ? reason.message : String(reason))}
        onTransaction={() => setNotice("排期已保存")} />
      <p role="status">{notice}</p>
    </CConfigProvider>
  );
}
