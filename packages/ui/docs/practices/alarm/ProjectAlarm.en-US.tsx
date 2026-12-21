import { useMemo, useState } from "react";
import { Message, type TableColumnData } from "@cedar-design/ui-react";

interface AlarmItem {
  key: string;
  level: "P0" | "P1";
  title: string;
  station: string;
  metric: string;
  assignee: string;
  resolved: boolean;
  logs: string[];
}

const initialAlarms: AlarmItem[] = [
  {
    key: "ALM-901",
    level: "P0",
    title: "Liquid-cooled Connector #2 thermal cutoff triggered",
    station: "Hongqiao Supercharge Hub",
    metric: "Connector 86.4°C (Limit 80°C)",
    assignee: "Liam",
    resolved: false,
    logs: ["17:12 Edge gateway engaged thermal emergency lockout", "17:13 Auto-created P0 incident ticket"],
  },
  {
    key: "ALM-904",
    level: "P1",
    title: "Storage Inverter PCS-B RS485 packet loss elevated",
    station: "Binjiang Storage Park",
    metric: "Packet loss 4.8% (5m window)",
    assignee: "Maya",
    resolved: false,
    logs: ["16:50 Intermittent CRC retries detected on bus B"],
  },
];

export default function ProjectAlarm() {
  const [alarms, setAlarms] = useState(initialAlarms);
  const [filter, setFilter] = useState<"all" | "P0" | "active">("all");
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [note, setNote] = useState("");

  const activeAlarm = alarms.find((item) => item.key === activeKey) ?? null;
  const p0ActiveCount = alarms.filter((item) => item.level === "P0" && !item.resolved).length;

  const filtered = useMemo(
    () =>
      alarms.filter((item) => {
        if (filter === "P0") return item.level === "P0";
        if (filter === "active") return !item.resolved;
        return true;
      }),
    [alarms, filter],
  );

  const columns: TableColumnData[] = [
    {
      title: "Severity",
      dataIndex: "level",
      width: 100,
      render: ({ record }) => (
        <CTag color={record.resolved ? "green" : record.level === "P0" ? "red" : "orange"}>
          {record.resolved ? "Resolved" : record.level}
        </CTag>
      ),
    },
    { title: "Ticket ID", dataIndex: "key", width: 110 },
    { title: "Incident Summary", dataIndex: "title" },
    { title: "Station", dataIndex: "station", width: 180 },
    { title: "Telemetry Snapshot", dataIndex: "metric", width: 190 },
    { title: "Assignee", dataIndex: "assignee", width: 100 },
    {
      title: "Action",
      width: 100,
      render: ({ record }) => (
        <CButton size="sm" variant="text" onClick={() => { setActiveKey(String(record.key ?? "")); setNote(""); }}>
          Triage
        </CButton>
      ),
    },
  ];

  function resolveActive() {
    if (!activeAlarm) return;
    const summary = note.trim() || "Reset coolant circulation pump, verified insulation, and restored connector";
    setAlarms((prev) =>
      prev.map((item) =>
        item.key === activeAlarm.key
          ? { ...item, resolved: true, logs: [`Just now ${item.assignee} resolved: ${summary}`, ...item.logs] }
          : item,
      ),
    );
    setActiveKey(null);
    Message.success(`Incident ${activeAlarm.key} resolved`);
  }

  return (
    <CSpace direction="column" block size="md">
      {p0ActiveCount > 0 && (
        <CAlert
          status="danger"
          title={`${p0ActiveCount} unresolved P0 critical incident requires immediate dispatch`}
        />
      )}

      <CPageHeader
        title="Live Alarms & Incident Workbench"
        subtitle="Severity triage, telemetry inspection, and in-place drawer resolution"
        extra={
          <CRadioGroup
            aria-label="Alarm filter"
            variant="enclosed"
            value={filter}
            options={[
              { label: "All Incidents", value: "all" },
              { label: "P0 Only", value: "P0" },
              { label: "Unresolved", value: "active" },
            ]}
            onValueChange={(val) => setFilter(val as typeof filter)}
          />
        }
      />

      <CTable data={filtered} columns={columns} pagination={false} />

      <CDrawer
        open={!!activeAlarm}
        title={activeAlarm ? `Incident Triage · ${activeAlarm.key}` : "Incident Triage"}
        width={460}
        confirmButtonText="Mark Resolved"
        confirmButtonDisabled={activeAlarm?.resolved}
        onOpenChange={(open) => !open && setActiveKey(null)}
        onConfirm={resolveActive}
      >
        {activeAlarm && (
          <CSpace direction="column" block size="md">
            <CDescriptions
              bordered
              column={1}
              data={[
                { label: "Incident", value: activeAlarm.title },
                { label: "Station", value: activeAlarm.station },
                { label: "Telemetry", value: activeAlarm.metric },
                { label: "Assignee", value: activeAlarm.assignee },
              ]}
            />
            <CForm layout="vertical">
              <CFormItem label="Reassign On-Site Engineer">
                <CRadioGroup
                  aria-label="Reassign engineer"
                  variant="enclosed"
                  value={activeAlarm.assignee}
                  options={["Liam", "Maya", "Noah"]}
                  onValueChange={(val) =>
                    setAlarms((prev) =>
                      prev.map((item) => (item.key === activeAlarm.key ? { ...item, assignee: String(val) } : item)),
                    )
                  }
                />
              </CFormItem>
              <CFormItem label="Resolution Note">
                <CTextarea
                  aria-label="Resolution Note"
                  value={note}
                  placeholder="Record root cause and verification measurement"
                  onValueChange={(val) => setNote(val ?? "")}
                />
              </CFormItem>
            </CForm>
            <CTimeline>
              {activeAlarm.logs.map((entry, idx) => (
                <CTimelineItem key={idx}>{entry}</CTimelineItem>
              ))}
            </CTimeline>
          </CSpace>
        )}
      </CDrawer>
    </CSpace>
  );
}
