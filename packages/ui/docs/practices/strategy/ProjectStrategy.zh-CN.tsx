import { useMemo, useState } from "react";
import { Message, type TableColumnData } from "@cedar-design/ui-react";

interface StrategyRule {
  key: string;
  node: string;
  name: string;
  threshold: string;
  enabled: boolean;
}

const treeData = [
  {
    label: "华东运营大区",
    value: "east",
    children: [
      { label: "上海超充集群", value: "east-sh" },
      { label: "江苏换电集群", value: "east-js" },
    ],
  },
  {
    label: "华南运营大区",
    value: "south",
    children: [{ label: "广深高速干线群", value: "south-gd" }],
  },
];

const nodeLabels: Record<string, string> = {
  east: "华东运营大区（全量）",
  "east-sh": "上海超充集群",
  "east-js": "江苏换电集群",
  south: "华南运营大区（全量）",
  "south-gd": "广深高速干线群",
};

const initialRules: StrategyRule[] = [
  { key: "R-01", node: "east-sh", name: "枪线过温自动降功率保护", threshold: "≥ 85°C 降至 50%", enabled: true },
  { key: "R-02", node: "east-sh", name: "晚高峰 18:00-21:00 动态服务费", threshold: "+0.15 元/kWh", enabled: true },
  { key: "R-03", node: "east-js", name: "电池仓 SOC 均衡夜间调度", threshold: "01:00 充至 92%", enabled: true },
  { key: "R-04", node: "south-gd", name: "节假日满位自动引导分流", threshold: "排队 ≥ 4 辆触发", enabled: false },
];

export default function ProjectStrategy() {
  const [selected, setSelected] = useState<Array<string | number>>(["east-sh"]);
  const [rules, setRules] = useState(initialRules);
  const [editing, setEditing] = useState<StrategyRule | null>(null);

  const activeNode = String(selected[0] ?? "east-sh");
  const scopedRules = useMemo(
    () => rules.filter((r) => r.node === activeNode || r.node.startsWith(`${activeNode}-`)),
    [rules, activeNode],
  );

  const columns: TableColumnData[] = [
    { title: "规则编号", dataIndex: "key", width: 100 },
    { title: "策略名称", dataIndex: "name" },
    { title: "触发阈值", dataIndex: "threshold", width: 170 },
    {
      title: "启用状态",
      width: 100,
      render: ({ record }) => (
        <CSwitch
          aria-label={`启用 ${record.name}`}
          value={Boolean(record.enabled)}
          onValueChange={(checked) => {
            setRules((prev) => prev.map((r) => (r.key === record.key ? { ...r, enabled: Boolean(checked) } : r)));
            Message.info(`${record.name} 已${checked ? "启用" : "停用"}`);
          }}
        />
      ),
    },
    {
      title: "操作",
      width: 110,
      render: ({ record }) => (
        <CButton size="sm" variant="outline" onClick={() => setEditing({ ...(record as StrategyRule) })}>
          调整阈值
        </CButton>
      ),
    },
  ];

  function saveThreshold() {
    if (!editing) return;
    setRules((prev) => prev.map((r) => (r.key === editing.key ? editing : r)));
    setEditing(null);
    Message.success("策略阈值已更新并下发网关");
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="树形分类与区域策略配置"
        subtitle="左树右表联动管理设备保护阈值与分时配价规则"
      />

      <CCard>
        <CSplit
          defaultSize={0.28}
          min="180px"
          ariaLabel="调整分类树宽度"
          style={{ minHeight: 280, width: "100%" }}
          first={
            <CSection title="区域集群目录">
              <CTree
                data={treeData}
                selectedValues={selected}
                defaultExpandedValues={["east", "south"]}
                onSelect={(keys) => keys.length > 0 && setSelected(keys)}
              />
            </CSection>
          }
          second={
            <div style={{ paddingInlineStart: 16 }}>
              <CSection title={`当前作用域：${nodeLabels[activeNode] ?? activeNode}`}>
                <CTable data={scopedRules} columns={columns} pagination={false} />
              </CSection>
            </div>
          }
        />
      </CCard>

      <CDrawer
        open={!!editing}
        title={editing ? `调整策略阈值 · ${editing.key}` : "调整策略阈值"}
        width={380}
        onOpenChange={(open) => !open && setEditing(null)}
        onConfirm={saveThreshold}
      >
        {editing && (
          <CForm layout="vertical">
            <CFormItem label="策略名称">
              <CInput value={editing.name} disabled />
            </CFormItem>
            <CFormItem label="触发条件与执行阈值" required>
              <CInput
                aria-label="触发条件与执行阈值"
                value={editing.threshold}
                onValueChange={(val) => setEditing({ ...editing, threshold: val ?? "" })}
              />
            </CFormItem>
          </CForm>
        )}
      </CDrawer>
    </CSpace>
  );
}
