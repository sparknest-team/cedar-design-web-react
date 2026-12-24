import { useMemo, useState } from "react";
import { Message, type TableColumnData } from "@cedar-design/ui-react";

interface AlarmTicket {
  key: string;
  level: "P0" | "P1" | "P2";
  station: string;
  device: string;
  reason: string;
  status: "Pending" | "In progress" | "Resolved";
  owner: string;
  logs: string[];
}

const engineers = [
  { label: "Liam (Lead Operator)", value: "Liam" },
  { label: "Noah (Field Service)", value: "Noah" },
  { label: "Emma (Firmware)", value: "Emma" },
];

const initialAlarms: AlarmTicket[] = [
  {
    key: "ALM-901",
    level: "P0",
    station: "Shanghai Hongqiao Swap Hub",
    device: "Liquid-Cooled Terminal #2",
    reason: "Cable temperature above 92C",
    status: "Pending",
    owner: "Unassigned",
    logs: ["14:32 Edge gateway reported thermal threshold alert"],
  },
  {
    key: "ALM-902",
    level: "P1",
    station: "Suzhou Park Supercharger",
    device: "BMS Gateway #04",
    reason: "BMS heartbeat lost (3x)",
    status: "In progress",
    owner: "Noah",
    logs: ["14:15 Dispatched to Noah", "14:10 Gateway heartbeat timeout"],
  },
  {
    key: "ALM-903",
    level: "P2",
    station: "Shenzhen Bay Swap Hub",
    device: "Security Camera CAM-02",
    reason: "Camera IR current low",
    status: "Resolved",
    owner: "Emma",
    logs: ["13:40 Emma remotely rebooted module and restored normal state", "13:05 Inspection triggered low-priority alert"],
  },
];

export default function ProjectAlarm() {
  const [levelFilter, setLevelFilter] = useState("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [assignee, setAssignee] = useState("Noah");
  const [note, setNote] = useState("");
  const [alarms, setAlarms] = useState<AlarmTicket[]>(initialAlarms);

  const activeAlarm = useMemo(
    () => alarms.find((a) => a.key === activeKey) ?? null,
    [alarms, activeKey],
  );
  const p0Count = useMemo(
    () => alarms.filter((a) => a.level === "P0" && a.status !== "Resolved").length,
    [alarms],
  );
  const filtered = useMemo(
    () => alarms.filter((a) => levelFilter === "all" || a.level === levelFilter),
    [alarms, levelFilter],
  );

  function openDrawer(row: AlarmTicket) {
    setActiveKey(row.key);
    setAssignee(row.owner === "Unassigned" ? "Noah" : row.owner);
    setNote("");
    setDrawerOpen(true);
  }

  function assignOwner() {
    if (!activeAlarm || !assignee) return;
    setAlarms((prev) =>
      prev.map((a) =>
        a.key === activeAlarm.key
          ? {
              ...a,
              owner: assignee,
              status: "In progress",
              logs: [`Just now Assigned ticket to ${assignee}`, ...a.logs],
            }
          : a,
      ),
    );
    Message.success(`Assigned to ${assignee}`);
  }

  function resolveTicket() {
    if (!activeAlarm) return;
    const summary = note.trim() || "Coolant loop reset and verified";
    setAlarms((prev) =>
      prev.map((a) =>
        a.key === activeAlarm.key
          ? {
              ...a,
              status: "Resolved",
              logs: [`Just now Closed: ${summary}`, ...a.logs],
            }
          : a,
      ),
    );
    setDrawerOpen(false);
    Message.success(`Resolved ${activeAlarm.key}`);
  }

  const columns: TableColumnData[] = [
    { title: "Ticket", dataIndex: "key" },
    {
      title: "Level",
      render: ({ record }) => (
        <CTag color={record.level === "P0" ? "red" : record.level === "P1" ? "orange" : "blue"}>
          {String(record.level ?? "")}
        </CTag>
      ),
    },
    {
      title: "Station / Device",
      render: ({ record }) => (
        <CTypographyText>
          {String(record.station ?? "")} · {String(record.device ?? "")}
        </CTypographyText>
      ),
    },
    { title: "Summary", dataIndex: "reason" },
    { title: "Assignee", dataIndex: "owner" },
    {
      title: "Status",
      render: ({ record }) => (
        <CTag color={record.status === "Resolved" ? "green" : record.status === "In progress" ? "brand" : "red"}>
          {String(record.status ?? "")}
        </CTag>
      ),
    },
    {
      title: "Action",
      render: ({ record }) => (
        <CButton size="sm" status="primary" variant="outline" onClick={() => openDrawer(record as AlarmTicket)}>
          {record.status === "Resolved" ? "Timeline" : "Dispatch"}
        </CButton>
      ),
    },
  ];

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Alarms & Ticket Dispatch"
        subtitle="Severity filtering, drawer dispatch, and audit timeline"
        showBack={false}
        extra={
          <CRadioGroup
            aria-label="Alarm severity filter"
            variant="enclosed"
            value={levelFilter}
            options={[
              { label: "All", value: "all" },
              { label: "P0 Critical", value: "P0" },
              { label: "P1 Warning", value: "P1" },
              { label: "P2 Info", value: "P2" },
            ]}
            onValueChange={(val) => setLevelFilter(String(val))}
          />
        }
      />

      {p0Count > 0 && (
        <CAlert
          status="danger"
          title={`${p0Count} critical P0 alarm requires immediate dispatch`}
        />
      )}

      <CCard>
        <CTable columns={columns} data={filtered} rowKey="key" pagination={false} />
      </CCard>

      <CDrawer
        open={drawerOpen}
        width={440}
        footer={false}
        unmountOnClose
        title={`Ticket ${activeAlarm?.key ?? ""}`}
        onOpenChange={setDrawerOpen}
      >
        {activeAlarm && (
          <CSpace direction="column" block size="md">
            <CDescriptions
              column={1}
              data={[
                { label: "Station", value: activeAlarm.station },
                { label: "Device", value: activeAlarm.device },
                { label: "Reason", value: activeAlarm.reason },
                { label: "Status", value: activeAlarm.status },
              ]}
            />
            {activeAlarm.status !== "Resolved" && (
              <CForm layout="vertical">
                <CFormItem label="Assign engineer">
                  <CSpace block>
                    <CPeopleSelect
                      aria-label="Assign engineer"
                      value={assignee}
                      options={engineers}
                      onValueChange={(val) => setAssignee(String(val ?? ""))}
                    />
                    <CButton variant="outline" onClick={assignOwner}>
                      Assign
                    </CButton>
                  </CSpace>
                </CFormItem>
                <CFormItem label="Resolution note">
                  <CTextarea
                    aria-label="Resolution note"
                    value={note}
                    placeholder="Record root cause and fix"
                    onValueChange={(val) => setNote(val ?? "")}
                  />
                </CFormItem>
                <CButton status="primary" variant="default" onClick={resolveTicket}>
                  Mark Resolved
                </CButton>
              </CForm>
            )}
            <CSection title="Activity Timeline">
              <CTimeline>
                {activeAlarm.logs.map((item, idx) => (
                  <CTimelineItem key={idx}>
                    <CTypographyText>{item}</CTypographyText>
                  </CTimelineItem>
                ))}
              </CTimeline>
            </CSection>
          </CSpace>
        )}
      </CDrawer>
    </CSpace>
  );
}
