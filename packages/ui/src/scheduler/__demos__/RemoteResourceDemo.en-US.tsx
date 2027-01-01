import { useCallback, useEffect, useRef, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent, SchedulerProps, SchedulerRequestResources, SchedulerResourceErrorContext } from "@cedar-design/ui-react/scheduler";

type Kind = "device" | "person";
const kinds = [{ value: "device", label: "Device API" }, { value: "person", label: "People API" }];
function initialEvents(kind: Kind): SchedulerEvent[] {
  return [{ id: `${kind}-job`, title: "Scheduled: linked to a resource on another page", start: "2026-09-09T09:00:00", end: "2026-09-09T10:00:00", resourceIds: [`${kind}-12`] }];
}
const directories = {
  device: Array.from({ length: 24 }, (_, index) => ({ id: `device-${index + 1}`, label: `Lab equipment ${index + 1}` })),
  person: Array.from({ length: 24 }, (_, index) => ({ id: `person-${index + 1}`, label: `Engineer ${index + 1}` })),
};

function delay(signal: AbortSignal) {
  return new Promise<void>((resolve, reject) => {
    signal.throwIfAborted();
    const abort = () => { clearTimeout(timer); reject(new Error("Aborted")); };
    const timer = setTimeout(() => {
      signal.removeEventListener("abort", abort);
      resolve();
    }, 500);
    signal.addEventListener("abort", abort, { once: true });
  });
}

export default function AsyncResources() {
  const [kind, setKind] = useState<Kind>("device");
  return <CConfigProvider locale={cedarEnUS}><ResourceSchedule key={kind} kind={kind} onKindChange={setKind} /></CConfigProvider>;
}

function ResourceSchedule({ kind, onKindChange }: { kind: Kind; onKindChange: (kind: Kind) => void }) {
  const directory = directories[kind];
  const [events, setEvents] = useState(() => initialEvents(kind));
  const [page, setPage] = useState(0);
  const [revision, setRevision] = useState(0);
  const [feedback, setFeedback] = useState("Open details to see the name or search in the resource dropdown.");
  const failSearch = useRef(false);
  const failResolve = useRef(false);
  const failedOperation = useRef<SchedulerResourceErrorContext["type"] | undefined>(undefined);
  const lifetime = useRef<AbortController | null>(null);
  useEffect(() => {
    const controller = new AbortController();
    lifetime.current = controller;
    return () => controller.abort();
  }, []);
  const visibleResources = directory.slice(page * 4, page * 4 + 4);
  const requestResources = useCallback<SchedulerRequestResources>(async ({ query, cursor, signal }) => {
    const fail = failSearch.current;
    failSearch.current = false;
    await delay(signal);
    if (fail) throw new Error("Simulate search network error");
    const matches = directory.filter(item => item.label.includes(query) || item.id.includes(query));
    const offset = Number(cursor ?? 0);
    if (failedOperation.current === "search") {
      failedOperation.current = undefined;
      setFeedback("Search succeeded. Continue selecting resources.");
    }
    return { items: matches.slice(offset, offset + 4), nextCursor: offset + 4 < matches.length ? String(offset + 4) : undefined };
  }, [directory]);
  const resolveResources = useCallback<NonNullable<SchedulerProps["resolveResources"]>>(async (ids, { signal }) => {
    const fail = failResolve.current;
    failResolve.current = false;
    await delay(signal);
    if (fail) throw new Error("Simulate lookup network error");
    if (failedOperation.current === "resolve") {
      failedOperation.current = undefined;
      setFeedback("Resource name loaded. Linked ID Keep unchanged.");
    }
    return directory.filter(item => ids.includes(item.id));
  }, [directory]);
  const beforeChange: NonNullable<SchedulerProps["beforeChange"]> = async ({ event, type }) => {
    if (!lifetime.current) return false;
    await delay(lifetime.current.signal);
    if (type !== "remove" && event.resourceIds?.some(id => !directory.some(item => item.id === id))) throw new Error("Resource not found");
    setFeedback("Mock save succeeded. The event stores only resourceIds, Display names are not saved.");
  };
  function resourceError(_error: unknown, context: SchedulerResourceErrorContext) {
    failedOperation.current = context.type;
    setFeedback(context.type === "resolve" ? "Could not display saved value: ID is retained. Click Retry on the event." : "Search failed. Retry in the dropdown.");
  }

  return <>
    <CSpace direction="column" align="stretch" wrap>
      <CFormItem layout="vertical" hideLabel>
        <CSelect value={kind} options={kinds} onChange={value => { if (value === "device" || value === "person") onKindChange(value); }} />
      </CFormItem>
      <CButton onClick={() => { failSearch.current = true; }}>Fail next search</CButton>
      <CButton onClick={() => { failResolve.current = true; setRevision(value => value + 1); }}>Simulate lookup failure and reload</CButton>
      <CButton onClick={() => setPage(value => (value + 1) % 6)}>Switch resource page</CButton>
    </CSpace>
    <p>Currently provides only {visibleResources.length} visible resources. An existing event links to resource 12 is outside this page and still uses ID displays the name from the API. Open the editor and search“12”or scroll to load more.</p>
    <p role="status">{feedback}</p>
    <CScheduler key={revision} value={events} onChange={setEvents} resources={visibleResources}
      resourceLabel={kind === "device" ? "Device" : "Staff"} requestResources={requestResources}
      resolveResources={resolveResources} beforeChange={beforeChange} onResourceError={resourceError}
      defaultMode="agenda" defaultDate="2026-09-09" />
  </>;
}
