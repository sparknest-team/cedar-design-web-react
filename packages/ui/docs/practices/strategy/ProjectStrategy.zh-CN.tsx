import { useMemo, useState } from "react";
import { Message, type TableColumnData } from "@cedar-design/ui-react";

interface PolicyRule {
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

const initialRules: PolicyRule[] = [
  { key: "R-01", node: "east-sh", name: "枪线过温自动降功率保护", threshold: "≥ 85°C 降至 50%", enabled: true },
  { key: "R-02", node: "east-sh", name: "晚高峰 18:00-21:00 动态服务费", threshold: "+0.15 元/kWh", enabled: true },
  { key: "R-03", node: "east-js", name: "电池仓 SOC 均衡夜间调度", threshold: "01:00 充至 92%", enabled: true },
  { key: "R-04", node: "south-gd", name: "节假日排队满员自动短信引导", threshold: "排队 ≥ 4 辆触发", enabled: false },
];

export default function ProjectStrategy() {
  const [splitSize, setSplitSize] = useState<number | string>(0.28);
  const [selectedNodes, setSelectedNodes] = useState<Array<string | number>>(["east-sh"]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editForm, setEditForm] = useState({ key: "", name: "", threshold: "" });
  const [rules, setRules] = useState<PolicyRule[]>(initialRules);

  const activeNode = String(selectedNodes[0] || "east-sh");
  const scopedRules = useMemo(
    () => rules.filter((r) => r.node === activeNode || r.node.startsWith(`${activeNode}-`)),
    [rules, activeNode],
  );

  function toggleRule(record: PolicyRule, val: boolean) {
    setRules((prev) => prev.map((r) => (r.key === record.key ? { ...r, enabled: val } : r)));
    Message.info(`${record.name} 已${val ? "启用" : "停用"}`);
  }

  function openEdit(record: PolicyRule) {
    setEditForm({ key: record.key, name: record.name, threshold: record.threshold });
    setDrawerOpen(true);
  }

  function saveRule() {
    setRules((prev) => prev.map((r) => (r.key === editForm.key ? { ...r, threshold: editForm.threshold } : r)));
    setDrawerOpen(false);
    Message.success("策略阈值已更新下发");
  }

  const columns: TableColumnData[] = [
    { title: "规则编号", dataIndex: "key" },
    { title: "策略名称", dataIndex: "name" },
    { title: "触发条件 / 阈值", dataIndex: "threshold" },
    {
      title: "启用",
      render: ({ record }) => (
        <CSwitch
          aria-label={`启用 ${String(record.name ?? "")}`}
          value={Boolean(record.enabled)}
          onValueChange={(v) => toggleRule(record as PolicyRule, Boolean(v))}
        />
      ),
    },
    {
      title: "操作",
      render: ({ record }) => (
        <CButton size="sm" variant="outline" onClick={() => openEdit(record as PolicyRule)}>
          调整阈值
        </CButton>
      ),
    },
  ];

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="区域策略与规则引擎"
        subtitle="左树右表联动管理设备保护阈值与运营配价规则"
        showBack={false}
      />

      <CCard>
        <CSplit
          size={splitSize}
          onSizeChange={setSplitSize}
          min="180px"
          style={{ minHeight: 300, width: "100%" }}
          ariaLabel="调整分类树宽度"
          first={
            <CSection title="区域集群目录">
              <CTree
                selectedValues={selectedNodes}
                data={treeData}
                defaultExpandedValues={["east", "south"]}
                onSelect={(keys) => keys.length > 0 && setSelectedNodes(keys)}
              />
            </CSection>
          }
          second={
            <CSpace direction="column" block size="md" style={{ paddingLeft: 16 }}>
              <CSection title={`当前作用域：${nodeLabels[activeNode] || activeNode}`}>
                <CTable rowKey="key" data={scopedRules} pagination={false} columns={columns} />
              </CSection>
            </CSpace>
          }
        />
      </CCard>

      <CDrawer
        open={drawerOpen}
        width={380}
        title={`调整策略参数 · ${editForm.key}`}
        unmountOnClose
        onOpenChange={setDrawerOpen}
        onConfirm={saveRule}
      >
        <CForm layout="vertical">
          <CFormItem label="策略名称">
            <CInput aria-label="策略名称" value={editForm.name} disabled />
          </CFormItem>
          <CFormItem label="触发条件与执行阈值" required>
            <CInput
              aria-label="触发条件与执行阈值"
              value={editForm.threshold}
              placeholder="请输入新的阈值表达式"
              onValueChange={(val) => setEditForm({ ...editForm, threshold: val ?? "" })}
            />
          </CFormItem>
        </CForm>
      </CDrawer>
    </CSpace>
  );
}
