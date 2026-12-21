import { useState } from "react";
import { Message } from "@cedar-design/ui-react";

const stageTitles = ["单据创建", "出库核验", "在途运输", "场站签收"];

export default function ProjectDetail() {
  const [stage, setStage] = useState(2);
  const [activeTab, setActiveTab] = useState<string | number>("checks");
  const [checks, setChecks] = useState([
    { id: "c1", label: "BMS 电芯压差小于 15mV 且绝缘检测合格", done: true },
    { id: "c2", label: "防震锁扣与温控冷板盲插接口封签完好", done: false },
  ]);
  const [logs, setLogs] = useState([
    { time: "10:30", text: "仓储专员 完成电池包 BMS 静态健康度复检" },
    { time: "09:15", text: "孟帅 创建 100kWh 电池资产跨仓调拨单 BAT-2026-0892" },
  ]);

  function advanceStage() {
    if (stage >= stageTitles.length) return;
    const next = stage + 1;
    setStage(next);
    setLogs((prev) => [{ time: "刚刚", text: `流转节点推进至「${stageTitles[next - 1]}」` }, ...prev]);
    Message.success(`已推进至：${stageTitles[next - 1]}`);
  }

  function toggleCheck(id: string, checked: boolean) {
    setChecks((prev) => prev.map((item) => (item.id === id ? { ...item, done: checked } : item)));
    const target = checks.find((item) => item.id === id);
    if (target) {
      setLogs((prev) => [
        { time: "刚刚", text: `${checked ? "完成核验" : "撤回核验"}：${target.label}` },
        ...prev,
      ]);
    }
  }

  const finished = stage >= stageTitles.length;

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="电池流转单详情"
        subtitle="BAT-2026-0892 · 100kWh 动力电池包跨仓调拨"
        extra={
          <CSpace align="center">
            <CTag color={finished ? "green" : "brand"}>{finished ? "已签收" : stageTitles[stage - 1]}</CTag>
            <CButton
              status="primary"
              variant="default"
              disabled={finished}
              onClick={advanceStage}
            >
              {finished ? "流转已完成" : "推进下一阶段"}
            </CButton>
          </CSpace>
        }
      />

      <CCard>
        <CSteps modelValue={stage} status={finished ? "finish" : "process"}>
          <CSteps.Step title="单据创建" description="调拨立项" />
          <CSteps.Step title="出库核验" description="安全检测" />
          <CSteps.Step title="在途运输" description="干线物流" />
          <CSteps.Step title="场站签收" description="入站上架" />
        </CSteps>
      </CCard>

      <CSection title="基础档案">
        <CDescriptions
          bordered
          column={{ xs: 1, md: 3 }}
          data={[
            { label: "调拨单号", value: "BAT-2026-0892" },
            { label: "资产规格", value: "100kWh 长续航液冷电池包" },
            { label: "调出仓库", value: "昆山区域中心仓 (A-04)" },
            { label: "目标场站", value: "上海虹桥枢纽换电站" },
            { label: "押运负责人", value: "孟帅" },
            { label: "当前健康度 (SOH)", value: "98.6%" },
          ]}
        />
      </CSection>

      <CCard>
        <CTabs value={activeTab} onValueChange={setActiveTab}>
          <CTabs.TabPane name="checks" title={`安全核验清单 (${checks.filter((c) => c.done).length}/${checks.length})`}>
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
          <CTabs.TabPane name="timeline" title={`审计时间线 (${logs.length})`}>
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
