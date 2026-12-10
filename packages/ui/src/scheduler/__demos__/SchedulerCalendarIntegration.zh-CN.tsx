import { useEffect, useRef, useState } from "react";
import {
  createSchedulerMemoryProvider,
  createSchedulerPrintHtml,
  exportSchedulerICalendar,
  importSchedulerICalendar,
} from "@cedar-design/ui-react/scheduler/adapters";
import { type SchedulerEvent, type SchedulerTransactionContext } from "@cedar-design/ui-react/scheduler/core";
import { cedarZhCN } from "@cedar-design/ui-react/locale";

const initialEvents: SchedulerEvent[] = [
  { id: "meeting", title: "团队会议", start: "2026-09-22T09:00", end: "2026-09-22T10:00" },
];

export default function CalendarIntegration() {
  const [provider] = useState(() => createSchedulerMemoryProvider(initialEvents));
  const [events, setEvents] = useState(initialEvents);
  const revisionRef = useRef(0);
  const [revision, setRevision] = useState(0);
  const [ical, setIcal] = useState("");
  const [error, setError] = useState("");

  useEffect(() => provider.subscribe?.((snapshot, origin) => {
    if (origin === "editor") return;
    revisionRef.current = snapshot.revision;
    setRevision(snapshot.revision);
    setEvents(snapshot.events);
  }), [provider]);

  async function save(context: SchedulerTransactionContext) {
    const expected = revisionRef.current;
    await new Promise(resolve => setTimeout(resolve, 300));
    const next = await provider.commit(context.changes, expected, "editor");
    revisionRef.current = next.revision;
    setRevision(next.revision);
  }

  async function remoteUpdate() {
    if (!events.length) return;
    const expected = revisionRef.current;
    try {
      const event = { ...events[0], title: `远端更新 ${expected + 1}` };
      await provider.commit([{ type: "update", event }], expected, "remote");
    } catch (cause) {
      setError(String(cause));
    }
  }

  function exportCalendar() {
    try {
      setIcal(exportSchedulerICalendar(events, { stamp: new Date(), name: "Cedar demo" }));
      setError("");
    } catch (cause) {
      setError(String(cause));
    }
  }

  async function importCalendar() {
    try {
      const parsed = importSchedulerICalendar(ical, { timeZone: "Asia/Shanghai" });
      if (parsed.series.length) throw new Error("含重复系列，请先通过 RRULE 适配器展开");
      const existing = new Set(events.map(event => event.id));
      await provider.commit(parsed.events.map(event => ({
        type: existing.has(event.id) ? "update" : "create", event,
      })), revisionRef.current, "import");
      setError("");
    } catch (cause) {
      setError(String(cause));
    }
  }

  function printCalendar() {
    const page = window.open("", "_blank");
    if (!page) return;
    page.opener = null;
    page.document.open();
    page.document.write(createSchedulerPrintHtml(events, { title: "团队日程" }));
    page.document.close();
    page.focus();
    page.print();
  }

  return <CConfigProvider locale={cedarZhCN}>
    <CSpace direction="column" block>
      <CAlert>模拟服务端持有版本号：编辑保存延迟 300ms，期间模拟远端更新会触发过期保护。导入/导出使用真实 ICS 文本；打印生成独立文档，不打印整页组件文档。</CAlert>
      <CSpace>
        <CButton onClick={remoteUpdate}>模拟远端更新</CButton>
        <CButton onClick={exportCalendar}>导出 ICS 文本</CButton>
        <CButton onClick={importCalendar}>导入 ICS 文本</CButton>
        <CButton onClick={printCalendar}>打印日程</CButton>
        <CTag>版本 {revision}</CTag>
      </CSpace>
      {error && <CAlert status="danger">{error}</CAlert>}
      <CTextarea value={ical} onValueChange={value => setIcal(value ?? "")} rows={4} placeholder="ICS 文本" />
      <CScheduler value={events} onValueChange={setEvents} defaultDate="2026-09-22"
        defaultMode="week" beforeTransaction={save} history />
    </CSpace>
  </CConfigProvider>;
}
