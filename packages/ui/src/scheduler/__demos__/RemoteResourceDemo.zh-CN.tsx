import { useCallback, useEffect, useRef, useState } from "react";
import { cedarZhCN } from "@cedar-design/ui-react/locale";
import type { SchedulerEvent, SchedulerBeforeChange, SchedulerRequestResources, SchedulerResolveResources, SchedulerResourceErrorContext } from "@cedar-design/ui-react/scheduler";

type Kind = "device" | "person";
const kinds = [{ value: "device", label: "设备接口" }, { value: "person", label: "人员接口" }];
function initialEvents(kind: Kind): SchedulerEvent[] {
  return [{ id: `${kind}-job`, title: "已有排期：关联不在本页的资源", start: "2026-09-09T09:00:00", end: "2026-09-09T10:00:00", resourceIds: [`${kind}-12`] }];
}
const directories = {
  device: Array.from({ length: 24 }, (_, index) => ({ id: `device-${index + 1}`, label: `实验设备 ${index + 1}` })),
  person: Array.from({ length: 24 }, (_, index) => ({ id: `person-${index + 1}`, label: `工程师 ${index + 1}` })),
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
  return <CConfigProvider locale={cedarZhCN}><ResourceSchedule key={kind} kind={kind} onKindChange={setKind} /></CConfigProvider>;
}

function ResourceSchedule({ kind, onKindChange }: { kind: Kind; onKindChange: (kind: Kind) => void }) {
  const directory = directories[kind];
  const [events, setEvents] = useState(() => initialEvents(kind));
  const [page, setPage] = useState(0);
  const [revision, setRevision] = useState(0);
  const [feedback, setFeedback] = useState("打开详情查看名称回显，或在资源下拉框搜索。");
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
    if (fail) throw new Error("模拟搜索网络错误");
    const matches = directory.filter(item => item.label.includes(query) || item.id.includes(query));
    const offset = Number(cursor ?? 0);
    if (failedOperation.current === "search") {
      failedOperation.current = undefined;
      setFeedback("搜索重试成功，可继续选择资源。");
    }
    return { items: matches.slice(offset, offset + 4), nextCursor: offset + 4 < matches.length ? String(offset + 4) : undefined };
  }, [directory]);
  const resolveResources = useCallback<SchedulerResolveResources>(async (ids, { signal }) => {
    const fail = failResolve.current;
    failResolve.current = false;
    await delay(signal);
    if (fail) throw new Error("模拟回显网络错误");
    if (failedOperation.current === "resolve") {
      failedOperation.current = undefined;
      setFeedback("资源名称回显成功，关联 ID 保持不变。");
    }
    return directory.filter(item => ids.includes(item.id));
  }, [directory]);
  const beforeChange: SchedulerBeforeChange = async ({ event, type }) => {
    if (!lifetime.current) return false;
    await delay(lifetime.current.signal);
    if (type !== "remove" && event.resourceIds?.some(id => !directory.some(item => item.id === id))) throw new Error("资源不存在");
    setFeedback("模拟接口保存成功，日程只保存 resourceIds，不保存显示名称。");
  };
  function resourceError(_error: unknown, context: SchedulerResourceErrorContext) {
    failedOperation.current = context.type;
    setFeedback(context.type === "resolve" ? "回显失败：ID 仍保留，点击日程内的重试按钮。" : "搜索失败：可在下拉框内重试。");
  }

  return <>
    <CSpace direction="column" align="stretch" wrap>
      <CFormItem layout="vertical" hideLabel>
        <CSelect value={kind} options={kinds} onValueChange={value => { if (value === "device" || value === "person") onKindChange(value); }} />
      </CFormItem>
      <CButton onClick={() => { failSearch.current = true; }}>下次搜索模拟失败</CButton>
      <CButton onClick={() => { failResolve.current = true; setRevision(value => value + 1); }}>模拟回显失败并重新加载</CButton>
      <CButton onClick={() => setPage(value => (value + 1) % 6)}>切换可见资源页</CButton>
    </CSpace>
    <p>当前仅提供 {visibleResources.length} 条可见资源。已有日程关联第 12 条，不在本页，仍通过 ID 接口回显名称。进入编辑器，搜索“12”或滚动加载更多。</p>
    <p role="status">{feedback}</p>
    <CScheduler key={revision} value={events} onValueChange={setEvents} resources={visibleResources}
      resourceLabel={kind === "device" ? "设备" : "人员"} requestResources={requestResources}
      resolveResources={resolveResources} beforeChange={beforeChange} onResourceError={resourceError}
      defaultMode="agenda" defaultDate="2026-09-09" />
  </>;
}
