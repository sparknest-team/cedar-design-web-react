import { useEffect, useRef, useState } from "react";
import {
  createSchedulerMemoryProvider,
  createSchedulerPrintHtml,
  exportSchedulerICalendar,
  importSchedulerICalendar,
} from "@cedar-design/ui-react/scheduler/adapters";
import { type SchedulerEvent, type SchedulerTransactionContext } from "@cedar-design/ui-react/scheduler/core";
import { cedarEnUS } from "@cedar-design/ui-react/locale";

const initialEvents: SchedulerEvent[] = [
  { id: "meeting", title: "Team meeting", start: "2026-09-22T09:00", end: "2026-09-22T10:00" },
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
    if (revisionRef.current !== expected) throw new Error("Calendar revision changed");
    const next = await provider.commit(context.changes, expected, "editor");
    revisionRef.current = next.revision;
    setRevision(next.revision);
  }

  async function remoteUpdate() {
    if (!events.length) return;
    const expected = revisionRef.current;
    try {
      const event = { ...events[0], title: `Remote update ${expected + 1}` };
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
      if (parsed.series.length) throw new Error("contains a recurring series. First use RRULE Expand adapter");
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
    page.document.write(createSchedulerPrintHtml(events, { title: "Team calendar" }));
    page.document.close();
    page.focus();
    page.print();
  }

  return <CConfigProvider locale={cedarEnUS}>
    <CSpace direction="column" block>
      <CAlert>Simulate server-side versioning. Save delay: 300ms, while editing triggers stale-version protection. Import/Export uses the real ICS text. Printing creates a separate document containing only the schedule.</CAlert>
      <CSpace>
        <CButton onClick={remoteUpdate}>Simulate remote update</CButton>
        <CButton onClick={exportCalendar}>Export ICS Item</CButton>
        <CButton onClick={importCalendar}>Import ICS Item</CButton>
        <CButton onClick={printCalendar}>Print schedule</CButton>
        <CTag>Version {revision}</CTag>
      </CSpace>
      {error && <CAlert status="danger">{error}</CAlert>}
      <CTextarea value={ical} onValueChange={value => setIcal(value ?? "")} rows={4} placeholder="ICS Item" />
      <CScheduler value={events} onValueChange={setEvents} defaultDate="2026-09-22"
        defaultMode="week" beforeTransaction={save} history />
    </CSpace>
  </CConfigProvider>;
}
