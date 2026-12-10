import { useCallback, useRef, useState } from "react";
import { cedarEnUS } from "@cedar-design/ui-react/locale";
import type { SchedulerRequestResources, SchedulerResolveResources } from "@cedar-design/ui-react/scheduler";

const directory = [
  { id: "north", label: "North depot" },
  { id: "west", label: "West depot" },
];
const shifts = [{
  id: "delivery", title: "Inbound shift",
  start: "2026-06-09T09:00", end: "2026-06-09T10:00", resourceIds: ["west"],
}];

export default function SchedulerResourceRetry() {
  const resolveFailed = useRef(false);
  const nextPageFailed = useRef(false);
  const [error, setError] = useState("");
  const resolveResources = useCallback<SchedulerResolveResources>(async (ids, { signal }) => {
    signal.throwIfAborted();
    if (!resolveFailed.current) {
      resolveFailed.current = true;
      throw new Error("Resource labels are temporarily unavailable.");
    }
    setError("");
    return directory.filter(resource => ids.includes(resource.id));
  }, []);
  const requestResources = useCallback<SchedulerRequestResources>(async ({ query, cursor, signal }) => {
    signal.throwIfAborted();
    if (cursor && !nextPageFailed.current) {
      nextPageFailed.current = true;
      throw new Error("The next page of resources could not be loaded.");
    }
    setError("");
    const matches = directory.filter(resource => resource.label.toLowerCase().includes(query.toLowerCase()));
    const start = Number(cursor ?? 0);
    return { items: matches.slice(start, start + 1), nextCursor: start + 1 < matches.length ? String(start + 1) : undefined };
  }, []);

  return (
    <CConfigProvider locale={cedarEnUS}>
      <CScheduler defaultDate="2026-06-09" defaultMode="agenda" defaultValue={shifts}
        resolveResources={resolveResources} requestResources={requestResources}
        onResourceError={reason => setError(reason instanceof Error ? reason.message : String(reason))} />
      {error && <p role="status">{error}</p>}
    </CConfigProvider>
  );
}
