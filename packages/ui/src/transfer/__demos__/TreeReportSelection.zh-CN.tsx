const groups = [
  { value: "finance", label: "财务", children: [
    { value: "sales", label: "门店销售" },
    { value: "returns", label: "退货清单" },
  ] },
  { value: "operations", label: "运营", children: [
    { value: "inventory", label: "库存日报" },
    { value: "late", label: "延迟配送" },
  ] },
];
const reports = groups.flatMap(group => group.children);

export default function TreeReportSelection() {
  return (
    <CTransfer data={reports} defaultValue={[{ value: "inventory" }]}
      sourceTitle="报表分类" targetTitle="订阅报表"
      renderSource={({ selectedKeys, onSelect }) => (
        <CTree data={groups} checkable checkedStrategy="child" checkedValues={selectedKeys}
          defaultExpandAll aria-label="按部门选择报表"
          onCheck={keys => onSelect(keys)} />
      )} />
  );
}
