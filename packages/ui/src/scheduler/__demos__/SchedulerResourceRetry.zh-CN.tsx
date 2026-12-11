import { useCallback, useRef, useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SchedulerRequestResources, SchedulerResolveResources } from "@cedar-design/ui-react/scheduler";

const directory = [
  { id: "north", label: "北区仓库" },
  { id: "west", label: "西区仓库" },
];
const shifts = [{
  id: "delivery", title: "入库排班",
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
      throw new Error("暂时无法加载资源名称。");
    }
    setError("");
    return directory.filter(resource => ids.includes(resource.id));
  }, []);
  const requestResources = useCallback<SchedulerRequestResources>(async ({ query, cursor, signal }) => {
    signal.throwIfAborted();
    if (cursor && !nextPageFailed.current) {
      nextPageFailed.current = true;
      throw new Error("下一页资源暂时无法加载。");
    }
    setError("");
    const matches = directory.filter(resource => resource.label.toLowerCase().includes(query.toLowerCase()));
    const start = Number(cursor ?? 0);
    return { items: matches.slice(start, start + 1), nextCursor: start + 1 < matches.length ? String(start + 1) : undefined };
  }, []);

  return (
    <CConfigProvider locale={cedarZhCN}>
      <CScheduler defaultDate="2026-06-09" defaultMode="agenda" defaultValue={shifts}
        resolveResources={resolveResources} requestResources={requestResources}
        onResourceError={reason => setError(reason instanceof Error ? reason.message : String(reason))} />
      {error && <p role="status">{error}</p>}
    </CConfigProvider>
  );
}
