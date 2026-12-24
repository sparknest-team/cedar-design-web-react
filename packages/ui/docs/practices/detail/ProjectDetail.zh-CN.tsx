import { useMemo, useState } from "react";
import { Message } from "@cedar-design/ui-react";

interface CheckItem {
  id: string;
  label: string;
  done: boolean;
}

const stageNames = ["单据创建", "出库核验", "在途运输", "场站签收"];

const meta = [
  { label: "单据编号", value: "BAT-2026-0892" },
  { label: "电池包规格", value: "100kWh 长续航电池包" },
  { label: "当前持有人", value: "孟帅（华东运维组）" },
  { label: "调出仓库", value: "上海嘉定中心仓" },
  { label: "目标场站", value: "苏州工业园换电站" },
  { label: "预计送达", value: "2026-12-22 18:00" },
];

const initialChecks: CheckItem[] = [
  { id: "c1", label: "BMS 固件版本一致性校验通过", done: true },
  { id: "c2", label: "电芯压差与绝缘阻抗检测合格", done: true },
  { id: "c3", label: "防震锁扣与运输铅封拍照归档", done: false },
];

const initialLogs = [
  { time: "14:20", text: "吴甲明 完成电芯绝缘阻抗出库复检" },
  { time: "11:05", text: "孟帅 创建电池调拨流转单 BAT-2026-0892" },
];

export default function ProjectDetail({ listHref }: { listHref?: string } = {}) {
  const [step, setStep] = useState(2);
  const [archived, setArchived] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [checks, setChecks] = useState<CheckItem[]>(initialChecks);
  const [logs, setLogs] = useState(initialLogs);

  const allChecked = useMemo(() => checks.every((c) => c.done), [checks]);

  function toggleCheck(item: CheckItem, val: boolean) {
    setChecks((prev) => prev.map((c) => (c.id === item.id ? { ...c, done: val } : c)));
    setLogs((prev) => [{ time: "刚刚", text: `${val ? "完成" : "撤回"}核验项：${item.label}` }, ...prev]);
  }

  function advanceStep() {
    if (!allChecked) {
      Message.warning("请先完成全部出库核验清单");
      return;
    }
    if (step < 4) {
      const next = step + 1;
      setStep(next);
      setLogs((prev) => [{ time: "刚刚", text: `流程推进至「${stageNames[next - 1]}」` }, ...prev]);
      Message.success(`已推进至：${stageNames[next - 1]}`);
    }
  }

  function addNote() {
    if (!noteText.trim()) return;
    setLogs((prev) => [{ time: "刚刚", text: `跟进备注：${noteText.trim()}` }, ...prev]);
    setNoteText("");
  }

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="电池流转单详情"
        subtitle="BAT-2026-0892 · 100kWh 资产跨仓调拨"
        showBack={false}
        extra={
          <CSpace>
            {listHref && (
              <CLink data-docs-link href={listHref} status="primary">
                返回列表
              </CLink>
            )}
            <CTag color={archived ? "gray" : step === 4 ? "green" : "brand"}>
              {archived ? "已归档" : step === 4 ? "已签收" : stageNames[step - 1]}
            </CTag>
            <CButton status="primary" variant="default" disabled={archived || step >= 4} onClick={advanceStep}>
              推进下一阶段
            </CButton>
            <CPopconfirm
              content="归档后单据转为只读，确认归档？"
              onConfirm={() => {
                setArchived(true);
                setLogs((prev) => [{ time: "刚刚", text: "单据已归档封存" }, ...prev]);
              }}
            >
              <CButton variant="outline" disabled={archived}>
                归档单据
              </CButton>
            </CPopconfirm>
          </CSpace>
        }
      />

      <CCard>
        <CSteps modelValue={step} status={step === 4 ? "finish" : "process"}>
          <CStep description="调拨立项">单据创建</CStep>
          <CStep description="安全检测">出库核验</CStep>
          <CStep description="干线物流">在途运输</CStep>
          <CStep description="入站上架">场站签收</CStep>
        </CSteps>
      </CCard>

      <CSection title="基础档案">
        <CCard>
          <CDescriptions data={meta} column={{ xs: 1, md: 3 }} />
        </CCard>
      </CSection>

      <CCard>
        <CTabs defaultValue="checks" tabListAriaLabel="详情子模块">
          <CTabPane name="checks" title="出库安全核验">
            <CList>
              {checks.map((item) => (
                <CListItem key={item.id}>
                  <CCheckbox
                    checked={item.done}
                    disabled={archived}
                    onValueChange={(v) => toggleCheck(item, Boolean(v))}
                  >
                    {item.label}
                  </CCheckbox>
                </CListItem>
              ))}
            </CList>
          </CTabPane>
          <CTabPane name="logs" title="审计与流转记录">
            <CSpace direction="column" block size="md">
              <CSpace>
                <CInput
                  aria-label="现场跟进备注"
                  value={noteText}
                  placeholder="添加现场跟进备注"
                  style={{ width: 280 }}
                  disabled={archived}
                  onValueChange={(v) => setNoteText(v ?? "")}
                />
                <CButton variant="outline" disabled={archived} onClick={addNote}>
                  记录备注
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
