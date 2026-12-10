import { useCallback, useRef, useState } from "react";
import { useSchedulerDataSource, type SchedulerBeforeTransaction, type SchedulerRequestEvents } from "@cedar-design/ui-react/scheduler";
import { applySchedulerTransaction, cloneSchedulerEvent, isSchedulerEventInRange, schedulerDate, type SchedulerEvent, type SchedulerRange } from "@cedar-design/ui-react/scheduler/core";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

function initialEvents(): SchedulerEvent[] {
  return Array.from({ length: 90 }, (_, index) => ({
    id: `remote-${index}`,
    title: `Remote plan ${index + 1}`,
    start: new Date(2026, 7, 15 + index, 9),
    end: new Date(2026, 7, 15 + index, 10),
  }));
}

export default function SchedulerRemoteRange() {
  const server = useRef<{ events: SchedulerEvent[]; requests: number; fail: boolean; outOfOrder: boolean } | null>(null);
  if (server.current === null) server.current = { events: initialEvents(), requests: 0, fail: false, outOfOrder: false };
  const [requests, setRequests] = useState(0);
  const [date, setDate] = useState(() => schedulerDate("2026-09-09"));
  const [range, setRange] = useState<SchedulerRange>();
  const [fail, setFail] = useState(false);
  const [outOfOrder, setOutOfOrder] = useState(false);
  const [status, setStatus] = useState("Edited events are saved to the simulated server.");
  const requestEvents = useCallback<SchedulerRequestEvents>(async query => {
    const backend = server.current!;
    const sequence = ++backend.requests;
    setRequests(sequence);
    const { fail, outOfOrder } = backend;
    const result = backend.events.filter(event => isSchedulerEventInRange(event, query)).map(cloneSchedulerEvent);
    await new Promise<void>((resolve, reject) => {
      const abort = () => {
        clearTimeout(timer);
        reject(new Error("Aborted"));
      };
      const delay = outOfOrder ? (sequence % 2 ? 1800 : 200) : 450;
      const timer = setTimeout(() => {
        query.signal.removeEventListener("abort", abort);
        resolve();
      }, delay);
      if (!outOfOrder) query.signal.addEventListener("abort", abort, { once: true });
    });
    if (fail) throw new Error("Simulate API failure");
    return result;
  }, []);
  const { events, loading, error, refresh, setEvents } = useSchedulerDataSource({ range, requestEvents });
  const persist: SchedulerBeforeTransaction = ({ changes }) => {
    const backend = server.current!;
    backend.events = applySchedulerTransaction(backend.events, changes);
    setStatus(`Saved ${changes.length} changes. Query cache invalidated`);
  };
  function jump(offset: number) {
    setDate(previous => {
      const next = new Date(previous);
      next.setDate(next.getDate() + offset);
      return next;
    });
  }
  return <CConfigProvider locale={cedarEnUS}>
    <CSpace direction="column" block>
      <CAlert>Page changes request the visible range. Previously visited dates use 30 second cache. Simulate a failure and retry, or switch dates quickly to check that the latest response wins.</CAlert>
      <CSpace wrap>
        <CButton onClick={() => void refresh()}>Refresh / Retry</CButton>
        <CButton onClick={() => jump(1)}>Next day</CButton>
        <CButton onClick={() => jump(-1)}>Previous day</CButton>
        <CCheckbox checked={fail} onValueChange={value => { const next = value === true; server.current!.fail = next; setFail(next); }}>Simulate load failure</CCheckbox>
        <CCheckbox checked={outOfOrder} onValueChange={value => { const next = value === true; server.current!.outOfOrder = next; setOutOfOrder(next); }}>Simulate out-of-order responses</CCheckbox>
      </CSpace>
      <CSpace wrap>
        <CTag>Request {requests} times</CTag>
        <CTag>{loading ? "Loading" : error ? "Could not load. Try again." : `Loaded ${events.length} items`}</CTag>
        <CTag>{status}</CTag>
      </CSpace>
      <CScheduler value={events} onValueChange={setEvents} date={date} onDateChange={setDate}
        defaultMode="day" readOnly={loading || !!error} beforeTransaction={persist} onRangeChange={setRange} />
    </CSpace>
  </CConfigProvider>;
}
