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
    label: "East Grid Region",
    value: "east",
    children: [
      { label: "Shanghai Supercharge Cluster", value: "east-sh" },
      { label: "Jiangsu Swap Cluster", value: "east-js" },
    ],
  },
  {
    label: "South Grid Region",
    value: "south",
    children: [{ label: "Guangzhou-Shenzhen Corridor", value: "south-gd" }],
  },
];

const nodeLabels: Record<string, string> = {
  east: "East Grid Region (All)",
  "east-sh": "Shanghai Supercharge Cluster",
  "east-js": "Jiangsu Swap Cluster",
  south: "South Grid Region (All)",
  "south-gd": "Guangzhou-Shenzhen Corridor",
};

const initialRules: StrategyRule[] = [
  { key: "R-01", node: "east-sh", name: "Connector thermal power derating", threshold: ">= 85°C derate to 50%", enabled: true },
  { key: "R-02", node: "east-sh", name: "Evening peak 18:00-21:00 service fee", threshold: "+$0.03 / kWh", enabled: true },
  { key: "R-03", node: "east-js", name: "Overnight battery bay SOC balancing", threshold: "01:00 target 92% SOC", enabled: true },
  { key: "R-04", node: "south-gd", name: "Holiday queue overflow reroute", threshold: "Trigger at >= 4 vehicles", enabled: false },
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
    { title: "Rule ID", dataIndex: "key", width: 95 },
    { title: "Policy Name", dataIndex: "name" },
    { title: "Trigger Threshold", dataIndex: "threshold", width: 190 },
    {
      title: "Enabled",
      width: 95,
      render: ({ record }) => (
        <CSwitch
          aria-label={`Enable ${record.name}`}
          value={Boolean(record.enabled)}
          onValueChange={(checked) => {
            setRules((prev) => prev.map((r) => (r.key === record.key ? { ...r, enabled: Boolean(checked) } : r)));
            Message.info(`${record.name} ${checked ? "enabled" : "disabled"}`);
          }}
        />
      ),
    },
    {
      title: "Action",
      width: 110,
      render: ({ record }) => (
        <CButton size="sm" variant="outline" onClick={() => setEditing({ ...(record as StrategyRule) })}>
          Tune
        </CButton>
      ),
    },
  ];

  function saveThreshold() {
    if (!editing) return;
    setRules((prev) => prev.map((r) => (r.key === editing.key ? editing : r)));
    setEditing(null);
    Message.success("Policy threshold updated and pushed to edge gateways");
  }

  return (
    <CSpace direction="column" block size="md">
      <CPageHeader
        title="Hierarchy & Regional Policy Engine"
        subtitle="Resizable left-tree and right-table workbench for scoped protection and tariff rules"
      />

      <CCard>
        <CSplit
          defaultSize={0.28}
          min="180px"
          ariaLabel="Resize hierarchy pane"
          style={{ minHeight: 280, width: "100%" }}
          first={
            <CSection title="Cluster Directory">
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
              <CSection title={`Active Scope: ${nodeLabels[activeNode] ?? activeNode}`}>
                <CTable data={scopedRules} columns={columns} pagination={false} />
              </CSection>
            </div>
          }
        />
      </CCard>

      <CDrawer
        open={!!editing}
        title={editing ? `Tune Policy · ${editing.key}` : "Tune Policy"}
        width={380}
        onOpenChange={(open) => !open && setEditing(null)}
        onConfirm={saveThreshold}
      >
        {editing && (
          <CForm layout="vertical">
            <CFormItem label="Policy Name">
              <CInput value={editing.name} disabled />
            </CFormItem>
            <CFormItem label="Threshold Expression" required>
              <CInput
                aria-label="Threshold Expression"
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
