const groups = [
  {
    value: "finance",
    label: "Finance",
    children: [
      { value: "sales", label: "Store sales" },
      { value: "returns", label: "Returns" },
    ],
  },
  {
    value: "operations",
    label: "Operations",
    children: [
      { value: "inventory", label: "Daily inventory" },
      { value: "late", label: "Late deliveries" },
    ],
  },
];
const reports = groups.flatMap((group) => group.children);

export default function TreeReportSelection() {
  return (
    <CTransfer
      data={reports}
      defaultValue={[{ value: "inventory" }]}
      sourceTitle="Report groups"
      targetTitle="Subscribed reports"
      renderSource={({ selectedKeys, onSelect }) => (
        <CTree
          data={groups}
          checkable
          checkedStrategy="child"
          checkedValues={selectedKeys}
          defaultExpandAll
          aria-label="Select reports by department"
          onCheck={(keys) => onSelect(keys)}
        />
      )}
    />
  );
}
