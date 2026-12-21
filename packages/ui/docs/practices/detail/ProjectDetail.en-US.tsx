import { useState } from "react";
import { Message } from "@cedar-design/ui-react";

const stageTitles = ["Order Created", "Outbound Check", "In Transit", "Depot Signed"];

export default function ProjectDetail() {
  const [stage, setStage] = useState(2);
  const [activeTab, setActiveTab] = useState<string | number>("checks");
  const [checks, setChecks] = useState([
    { id: "c1", label: "BMS cell voltage delta under 15mV and insulation verified", done: true },
    { id: "c2", label: "Shockproof latches and quick-disconnect coolant seals intact", done: false },
  ]);
  const [logs, setLogs] = useState([
    { time: "10:30", text: "Warehouse inspector completed BMS static SOH check" },
    { time: "09:15", text: "Liam created 100kWh battery transfer order BAT-2026-0892" },
  ]);

  function advanceStage() {
    if (stage >= stageTitles.length) return;
    const next = stage + 1;
    setStage(next);
    setLogs((prev) => [{ time: "Just now", text: `Workflow advanced to "${stageTitles[next - 1]}"` }, ...prev]);
    Message.success(`Advanced to: ${stageTitles[next - 1]}`);
  }

  function toggleCheck(id: string, checked: boolean) {
    setChecks((prev) => prev.map((item) => (item.id === id ? { ...item, done: checked } : item)));
    const target = checks.find((item) => item.id === id);
    if (target) {
      setLogs((prev) => [
        { time: "Just now", text: `${checked ? "Verified" : "Reopened"}: ${target.label}` },
        ...prev,
      ]);
    }
  }

  const finished = stage >= stageTitles.length;

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Battery Transfer Order Detail"
        subtitle="BAT-2026-0892 · 100kWh Battery Pack Cross-Depot Transfer"
        extra={
          <CSpace align="center">
            <CTag color={finished ? "green" : "brand"}>{finished ? "Signed Off" : stageTitles[stage - 1]}</CTag>
            <CButton
              status="primary"
              variant="default"
              disabled={finished}
              onClick={advanceStage}
            >
              {finished ? "Completed" : "Advance Stage"}
            </CButton>
          </CSpace>
        }
      />

      <CCard>
        <CSteps modelValue={stage} status={finished ? "finish" : "process"}>
          <CSteps.Step title="Order Created" description="Transfer initiated" />
          <CSteps.Step title="Outbound Check" description="Safety inspection" />
          <CSteps.Step title="In Transit" description="Linehaul carrier" />
          <CSteps.Step title="Depot Signed" description="Bay shelved" />
        </CSteps>
      </CCard>

      <CSection title="Core Archive">
        <CDescriptions
          bordered
          column={{ xs: 1, md: 3 }}
          data={[
            { label: "Order ID", value: "BAT-2026-0892" },
            { label: "Asset Spec", value: "100kWh Liquid-Cooled Pack" },
            { label: "Source Depot", value: "Kunshan Regional Hub (A-04)" },
            { label: "Target Station", value: "Hongqiao Swap Station" },
            { label: "Custodian", value: "Liam" },
            { label: "State of Health", value: "98.6%" },
          ]}
        />
      </CSection>

      <CCard>
        <CTabs value={activeTab} onValueChange={setActiveTab}>
          <CTabs.TabPane name="checks" title={`Safety Checklist (${checks.filter((c) => c.done).length}/${checks.length})`}>
            <CSpace direction="column" size="sm" style={{ paddingTop: 12 }}>
              {checks.map((item) => (
                <CCheckbox
                  key={item.id}
                  checked={item.done}
                  onValueChange={(val) => toggleCheck(item.id, Boolean(val))}
                >
                  {item.label}
                </CCheckbox>
              ))}
            </CSpace>
          </CTabs.TabPane>
          <CTabs.TabPane name="timeline" title={`Audit Timeline (${logs.length})`}>
            <div style={{ paddingTop: 12 }}>
              <CTimeline>
                {logs.map((log, idx) => (
                  <CTimelineItem key={idx} label={log.time}>
                    {log.text}
                  </CTimelineItem>
                ))}
              </CTimeline>
            </div>
          </CTabs.TabPane>
        </CTabs>
      </CCard>
    </CSpace>
  );
}
