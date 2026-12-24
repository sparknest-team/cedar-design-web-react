import { useMemo, useState } from "react";
import { Message, type TableColumnData } from "@cedar-design/ui-react";

interface AlarmTicket {
  key: string;
  level: "P0" | "P1" | "P2";
  station: string;
  device: string;
  reason: string;
  status: "待派单" | "处理中" | "已恢复";
  owner: string;
  logs: string[];
}

const engineers = [
  { label: "孟帅（华东值班长）", value: "孟帅" },
  { label: "吴甲明（现场排障组）", value: "吴甲明" },
  { label: "陈琳（设备固件组）", value: "陈琳" },
];

const initialAlarms: AlarmTicket[] = [
  {
    key: "ALM-901",
    level: "P0",
    station: "上海虹桥枢纽换电站",
    device: "2 号液冷充电终端",
    reason: "枪线温度超阈值 (92°C)",
    status: "待派单",
    owner: "未指派",
    logs: ["14:32 边缘网关上报枪线温度异常告警"],
  },
  {
    key: "ALM-902",
    level: "P1",
    station: "苏州工业园超充站",
    device: "BMS 通讯网关 #04",
    reason: "心跳包连续丢失 3 次",
    status: "处理中",
    owner: "吴甲明",
    logs: ["14:15 已自动派单至 吴甲明", "14:10 网关上报心跳超时"],
  },
  {
    key: "ALM-903",
    level: "P2",
    station: "深圳湾科技园换电站",
    device: "安防摄像头 CAM-02",
    reason: "夜间补光灯电流偏低",
    status: "已恢复",
    owner: "陈琳",
    logs: ["13:40 陈琳 远程重启补光模块恢复正常", "13:05 巡检任务触发低优先级告警"],
  },
];

export default function ProjectAlarm() {
  const [levelFilter, setLevelFilter] = useState("all");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [dispatchOwner, setDispatchOwner] = useState("");
  const [resolveNote, setResolveNote] = useState("");
  const [alarms, setAlarms] = useState<AlarmTicket[]>(initialAlarms);

  const activeAlarm = useMemo(
    () => alarms.find((a) => a.key === activeKey) ?? null,
    [alarms, activeKey],
  );
  const p0Pending = useMemo(
    () => alarms.filter((a) => a.level === "P0" && a.status !== "已恢复").length,
    [alarms],
  );
  const filtered = useMemo(
    () => alarms.filter((a) => levelFilter === "all" || a.level === levelFilter),
    [alarms, levelFilter],
  );

  function openHandle(row: AlarmTicket) {
    setActiveKey(row.key);
    setDispatchOwner(row.owner === "未指派" ? "吴甲明" : row.owner);
    setResolveNote("");
    setDrawerOpen(true);
  }

  function assignTicket() {
    if (!activeAlarm || !dispatchOwner) return;
    setAlarms((prev) =>
      prev.map((a) =>
        a.key === activeAlarm.key
          ? {
              ...a,
              owner: dispatchOwner,
              status: "处理中",
              logs: [`刚刚 转派工单至 ${dispatchOwner}`, ...a.logs],
            }
          : a,
      ),
    );
    Message.success(`已指派给 ${dispatchOwner}`);
  }

  function closeTicket() {
    if (!activeAlarm) return;
    const summary = resolveNote.trim() || "现场排障恢复正常";
    setAlarms((prev) =>
      prev.map((a) =>
        a.key === activeAlarm.key
          ? {
              ...a,
              status: "已恢复",
              logs: [`刚刚 关闭工单：${summary}`, ...a.logs],
            }
          : a,
      ),
    );
    setDrawerOpen(false);
    Message.success(`告警 ${activeAlarm.key} 已闭环`);
  }

  const columns: TableColumnData[] = [
    { title: "告警单号", dataIndex: "key" },
    {
      title: "级别",
      render: ({ record }) => (
        <CTag color={record.level === "P0" ? "red" : record.level === "P1" ? "orange" : "blue"}>
          {String(record.level ?? "")}
        </CTag>
      ),
    },
    {
      title: "场站 / 设备",
      render: ({ record }) => (
        <CTypographyText>
          {String(record.station ?? "")} · {String(record.device ?? "")}
        </CTypographyText>
      ),
    },
    { title: "故障摘要", dataIndex: "reason" },
    { title: "责任人", dataIndex: "owner" },
    {
      title: "状态",
      render: ({ record }) => (
        <CTag color={record.status === "已恢复" ? "green" : record.status === "处理中" ? "brand" : "red"}>
          {String(record.status ?? "")}
        </CTag>
      ),
    },
    {
      title: "操作",
      render: ({ record }) => (
        <CButton size="sm" status="primary" variant="outline" onClick={() => openHandle(record as AlarmTicket)}>
          {record.status === "已恢复" ? "查看记录" : "派单处置"}
        </CButton>
      ),
    },
  ];

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="告警与工单调度台"
        subtitle="实时设备异常监控、一键派单与排障闭环"
        showBack={false}
        extra={
          <CRadioGroup
            aria-label="告警等级筛选"
            variant="enclosed"
            value={levelFilter}
            options={[
              { label: "全部告警", value: "all" },
              { label: "P0 阻断", value: "P0" },
              { label: "P1 预警", value: "P1" },
              { label: "P2 提示", value: "P2" },
            ]}
            onValueChange={(val) => setLevelFilter(String(val))}
          />
        }
      />

      {p0Pending > 0 && (
        <CAlert
          status="danger"
          title={`当前有 ${p0Pending} 条 P0 级阻断告警待处置，请优先派单核查`}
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
        title={`工单处置 · ${activeAlarm?.key ?? ""}`}
        onOpenChange={setDrawerOpen}
      >
        {activeAlarm && (
          <CSpace direction="column" block size="md">
            <CDescriptions
              column={1}
              data={[
                { label: "告警场站", value: activeAlarm.station },
                { label: "故障设备", value: activeAlarm.device },
                { label: "告警原因", value: activeAlarm.reason },
                { label: "当前状态", value: activeAlarm.status },
              ]}
            />
            {activeAlarm.status !== "已恢复" && (
              <CForm layout="vertical">
                <CFormItem label="指派/转派工程师">
                  <CSpace block>
                    <CPeopleSelect
                      aria-label="指派工程师"
                      value={dispatchOwner}
                      options={engineers}
                      onValueChange={(val) => setDispatchOwner(String(val ?? ""))}
                    />
                    <CButton variant="outline" onClick={assignTicket}>
                      确认指派
                    </CButton>
                  </CSpace>
                </CFormItem>
                <CFormItem label="排障结论备注">
                  <CTextarea
                    aria-label="排障结论备注"
                    value={resolveNote}
                    placeholder="填写恢复措施或更换备件编号"
                    onValueChange={(val) => setResolveNote(val ?? "")}
                  />
                </CFormItem>
                <CButton status="primary" variant="default" onClick={closeTicket}>
                  标记已恢复并关单
                </CButton>
              </CForm>
            )}
            <CSection title="处置时间线">
              <CTimeline>
                {activeAlarm.logs.map((log, idx) => (
                  <CTimelineItem key={idx}>{log}</CTimelineItem>
                ))}
              </CTimeline>
            </CSection>
          </CSpace>
        )}
      </CDrawer>
    </CSpace>
  );
}
