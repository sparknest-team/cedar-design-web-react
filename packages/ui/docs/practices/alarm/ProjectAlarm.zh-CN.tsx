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
    title: "液冷超充 02 号枪头温度越限保护停机",
    station: "上海虹桥超充站",
    metric: "枪温 86.4°C (阈值 80°C)",
    assignee: "孟帅",
    resolved: false,
    logs: ["17:12 边缘网关触发硬件温控急停锁止", "17:13 自动生成 P0 抢修工单"],
  },
  {
    key: "ALM-904",
    level: "P1",
    title: "储能逆变器 PCS-B 相通信丢包率偏高",
    station: "杭州滨江储能站",
    metric: "丢包率 4.8% (持续 5min)",
    assignee: "林悦",
    resolved: false,
    logs: ["16:50 RS485 总线检测到间歇性校验重传"],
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
      title: "级别",
      dataIndex: "level",
      width: 85,
      render: ({ record }) => (
        <CTag color={record.resolved ? "green" : record.level === "P0" ? "red" : "orange"}>
          {record.resolved ? "已恢复" : record.level}
        </CTag>
      ),
    },
    { title: "告警编号", dataIndex: "key", width: 110 },
    { title: "告警摘要", dataIndex: "title" },
    { title: "发生场站", dataIndex: "station", width: 150 },
    { title: "实时报文值", dataIndex: "metric", width: 180 },
    { title: "责任工程师", dataIndex: "assignee", width: 110 },
    {
      title: "操作",
      width: 110,
      render: ({ record }) => (
        <CButton size="sm" variant="text" onClick={() => { setActiveKey(String(record.key ?? "")); setNote(""); }}>
          排障处置
        </CButton>
      ),
    },
  ];

  function resolveActive() {
    if (!activeAlarm) return;
    const summary = note.trim() || "现场复位冷却循环泵并完成绝缘复测，恢复并网";
    setAlarms((prev) =>
      prev.map((item) =>
        item.key === activeAlarm.key
          ? { ...item, resolved: true, logs: [`刚刚 ${item.assignee} 结单：${summary}`, ...item.logs] }
          : item,
      ),
    );
    setActiveKey(null);
    Message.success(`告警 ${activeAlarm.key} 已闭环恢复`);
  }

  return (
    <CSpace direction="column" block size="md">
      {p0ActiveCount > 0 && (
        <CAlert
          status="danger"
          title={`当前存在 ${p0ActiveCount} 条未恢复的 P0 阻断级告警，请优先派单处置`}
        />
      )}

      <CPageHeader
        title="实时告警与工单工作台"
        subtitle="分级监控过滤、报文快照核查与不跳页抽屉结单"
        extra={
          <CRadioGroup
            aria-label="告警筛选"
            variant="enclosed"
            value={filter}
            options={[
              { label: "全部告警", value: "all" },
              { label: "仅看 P0", value: "P0" },
              { label: "待恢复", value: "active" },
            ]}
            onValueChange={(val) => setFilter(val as typeof filter)}
          />
        }
      />

      <CTable data={filtered} columns={columns} pagination={false} />

      <CDrawer
        open={!!activeAlarm}
        title={activeAlarm ? `工单排障 · ${activeAlarm.key}` : "工单排障"}
        width={460}
        confirmButtonText="确认恢复结单"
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
                { label: "告警内容", value: activeAlarm.title },
                { label: "关联场站", value: activeAlarm.station },
                { label: "遥测快照", value: activeAlarm.metric },
                { label: "当前指派", value: activeAlarm.assignee },
              ]}
            />
            <CForm layout="vertical">
              <CFormItem label="转派现场工程师">
                <CRadioGroup
                  aria-label="转派工程师"
                  variant="enclosed"
                  value={activeAlarm.assignee}
                  options={["孟帅", "林悦", "周凯"]}
                  onValueChange={(val) =>
                    setAlarms((prev) =>
                      prev.map((item) => (item.key === activeAlarm.key ? { ...item, assignee: String(val) } : item)),
                    )
                  }
                />
              </CFormItem>
              <CFormItem label="排障处置结论">
                <CTextarea
                  aria-label="排障处置结论"
                  value={note}
                  placeholder="输入现场排障措施与复测结果"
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
