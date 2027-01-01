import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface CheckItem {
  id: string;
  label: string;
  done: boolean;
}

const stageNames = ["Order Created", "Outbound Check", "In Transit", "Site Signed"];

const meta = [
  { label: "Order ID", value: "BAT-2026-0892" },
  { label: "Pack Spec", value: "100kWh Long-Range Battery Pack" },
  { label: "Custodian", value: "Liam (East Ops Team)" },
  { label: "Source Depot", value: "Shanghai Jiading Central Depot" },
  { label: "Target Station", value: "Suzhou Industrial Park Swap Hub" },
  { label: "ETA", value: "2026-12-22 18:00" },
];

const initialChecks: CheckItem[] = [
  { id: "c1", label: "BMS firmware version consistency verified", done: true },
  { id: "c2", label: "Cell voltage delta and insulation resistance passed", done: true },
  { id: "c3", label: "Shock-lock latch and transit seal photographed", done: false },
];

const initialLogs = [
  { time: "14:20", text: "Noah completed outbound cell insulation re-inspection" },
  { time: "11:05", text: "Liam created battery transfer order BAT-2026-0892" },
];

export default function ProjectDetail({ listHref }: { listHref?: string } = {}) {
  const [step, setStep] = useState(1);
  const [archived, setArchived] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [checks, setChecks] = useState<CheckItem[]>(initialChecks);
  const [logs, setLogs] = useState(initialLogs);

  const allChecked = useMemo(() => checks.every((c) => c.done), [checks]);

  function toggleCheck(item: CheckItem, val: boolean) {
    setChecks((prev) => prev.map((c) => (c.id === item.id ? { ...c, done: val } : c)));
    setLogs((prev) => [{ time: "Just now", text: `${val ? "Completed" : "Reverted"} check: ${item.label}` }, ...prev]);
  }

  function advanceStep() {
    if (!allChecked) {
      Message.warning("Complete all outbound safety checks first");
      return;
    }
    if (step < 3) {
      const next = step + 1;
      setStep(next);
      setLogs((prev) => [{ time: "Just now", text: `Workflow advanced to "${stageNames[next]}"` }, ...prev]);
      Message.success(`Advanced to: ${stageNames[next]}`);
    }
  }

  function addNote() {
    if (!noteText.trim()) return;
    setLogs((prev) => [{ time: "Just now", text: `Follow-up note: ${noteText.trim()}` }, ...prev]);
    setNoteText("");
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Battery Transfer Order Detail"
        subtitle="BAT-2026-0892 · 100kWh cross-depot asset transfer"
        showBack={false}
        extra={
          <CSpace>
            {listHref && (
              <CLink data-docs-link href={listHref} status="primary">
                Back to List
              </CLink>
            )}
            <CTag color={archived ? "gray" : step === 3 ? "green" : "brand"}>
              {archived ? "Archived" : step === 3 ? "Signed" : stageNames[step]}
            </CTag>
            <CButton status="primary" variant="default" disabled={archived || step >= 3} onClick={advanceStep}>
              Advance Stage
            </CButton>
            <CPopconfirm
              content="Archiving locks this order as read-only. Confirm archive?"
              onConfirm={() => {
                setArchived(true);
                setLogs((prev) => [{ time: "Just now", text: "Order archived as read-only" }, ...prev]);
              }}
            >
              <CButton variant="outline" disabled={archived}>
                Archive Order
              </CButton>
            </CPopconfirm>
          </CSpace>
        }
      />

      <CCard>
        <CSteps value={step} status={step === 3 ? "finish" : "process"}>
          <CStep description="Initiated">Order Created</CStep>
          <CStep description="Safety check">Outbound Check</CStep>
          <CStep description="Line-haul">In Transit</CStep>
          <CStep description="Rack-in">Site Signed</CStep>
        </CSteps>
      </CCard>

      <CSection title="Asset Metadata">
        <CCard>
          <CDescriptions data={meta} column={{ xs: 1, md: 3 }} />
        </CCard>
      </CSection>

      <CCard>
        <CTabs defaultValue="checks" tabListAriaLabel="Detail modules">
          <CTabPane name="checks" title="Outbound Safety Checks">
            <CList>
              {checks.map((item) => (
                <CListItem key={item.id}>
                  <CCheckbox
                    checked={item.done}
                    disabled={archived}
                    onChange={(v) => toggleCheck(item, Boolean(v))}
                  >
                    {item.label}
                  </CCheckbox>
                </CListItem>
              ))}
            </CList>
          </CTabPane>
          <CTabPane name="logs" title="Audit & Transfer Logs">
            <CSpace direction="column" block size="md">
              <CSpace>
                <CInput
                  aria-label="Follow-up note"
                  value={noteText}
                  placeholder="Add field follow-up note"
                  style={{ width: 280 }}
                  disabled={archived}
                  onChange={(v) => setNoteText(v ?? "")}
                />
                <CButton variant="outline" disabled={archived} onClick={addNote}>
                  Add Note
                </CButton>
              </CSpace>
              <CTimeline>
                {logs.map((log, idx) => (
                  <CTimelineItem key={idx} label={log.time}>
                    {log.text}
                  </CTimelineItem>
                ))}
              </CTimeline>
            </CSpace>
          </CTabPane>
        </CTabs>
      </CCard>
    </CSpace>
  );
}
