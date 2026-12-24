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
    label: "East Region",
    value: "east",
    children: [
      { label: "Shanghai Superchargers", value: "east-sh" },
      { label: "Jiangsu Swap Hubs", value: "east-js" },
    ],
  },
  {
    label: "South Region",
    value: "south",
    children: [{ label: "Greater Bay Corridor", value: "south-gd" }],
  },
];

const nodeLabels: Record<string, string> = {
  east: "East Region (All)",
  "east-sh": "Shanghai Superchargers",
  "east-js": "Jiangsu Swap Hubs",
  south: "South Region (All)",
  "south-gd": "Greater Bay Corridor",
};

const initialRules: PolicyRule[] = [
  { key: "R-01", node: "east-sh", name: "Cable thermal derating protection", threshold: ">= 85C derate to 50%", enabled: true },
  { key: "R-02", node: "east-sh", name: "Evening peak dynamic service fee", threshold: "+0.15 USD/kWh", enabled: true },
  { key: "R-03", node: "east-js", name: "Overnight battery SOC balancing", threshold: "01:00 target 92%", enabled: true },
  { key: "R-04", node: "south-gd", name: "Queue overflow redirect alert", threshold: "Queue >= 4 vehicles", enabled: false },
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
    Message.info(`${record.name} ${val ? "enabled" : "disabled"}`);
  }

  function openEdit(row: PolicyRule) {
    setEditForm({ key: row.key, name: row.name, threshold: row.threshold });
    setDrawerOpen(true);
  }

  function saveRule() {
    setRules((prev) => prev.map((r) => (r.key === editForm.key ? { ...r, threshold: editForm.threshold } : r)));
    setDrawerOpen(false);
    Message.success("Policy threshold updated");
  }

  const columns: TableColumnData[] = [
    { title: "Rule ID", dataIndex: "key" },
    { title: "Policy Name", dataIndex: "name" },
    { title: "Threshold", dataIndex: "threshold" },
    {
      title: "Enabled",
      render: ({ record }) => (
        <CSwitch
          aria-label={`Enable ${String(record.name ?? "")}`}
          value={Boolean(record.enabled)}
          onValueChange={(v) => toggleRule(record as PolicyRule, Boolean(v))}
        />
      ),
    },
    {
      title: "Action",
      render: ({ record }) => (
        <CButton size="sm" variant="outline" onClick={() => openEdit(record as PolicyRule)}>
          Edit Threshold
        </CButton>
      ),
    },
  ];

  return (
    <CSpace direction="column" block size="lg">
      <CPageHeader
        title="Regional Policy Engine"
        subtitle="Tree-scoped protection thresholds and inline rule toggles"
        showBack={false}
      />

      <CCard>
        <CSplit
          size={splitSize}
          onSizeChange={setSplitSize}
          min="180px"
          style={{ minHeight: 300, width: "100%" }}
          ariaLabel="Resize category tree"
          first={
            <CSection title="Cluster Directory">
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
              <CSection title={`Active Scope: ${nodeLabels[activeNode] || activeNode}`}>
                <CTable rowKey="key" data={scopedRules} pagination={false} columns={columns} />
              </CSection>
            </CSpace>
          }
        />
      </CCard>

      <CDrawer
        open={drawerOpen}
        width={380}
        title={`Edit Policy · ${editForm.key}`}
        unmountOnClose
        onOpenChange={setDrawerOpen}
        onConfirm={saveRule}
      >
        <CForm layout="vertical">
          <CFormItem label="Policy Name">
            <CInput aria-label="Policy Name" value={editForm.name} disabled />
          </CFormItem>
          <CFormItem label="Threshold Expression" required>
            <CInput
              aria-label="Threshold Expression"
              value={editForm.threshold}
              placeholder="Enter new threshold expression"
              onValueChange={(val) => setEditForm({ ...editForm, threshold: val ?? "" })}
            />
          </CFormItem>
        </CForm>
      </CDrawer>
    </CSpace>
  );
}
