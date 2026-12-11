import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "id", title: "订单编号", manager: { required: true } },
];
const catalog = [
  { dataIndex: "weight", title: "重量" },
  { dataIndex: "warehouse", title: "仓库" },
  { dataIndex: "arrival", title: "到达日期" },
];
const columnSource = {
  async search({ keyword }: { keyword: string }) {
    await new Promise((resolve) => setTimeout(resolve, 350));
    const query = keyword.trim().toLowerCase();
    return { items: catalog.filter((column) => column.title.toLowerCase().includes(query)) };
  },
  async resolve(keys: string[]) {
    return catalog.filter((column) => keys.includes(column.dataIndex));
  },
};
const orders = [
  { key: "R42", id: "R42", weight: "18 kg", warehouse: "东仓", arrival: "2026-12-08" },
];

export default function ColumnManagerRemote() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnSource });

  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton onClick={manager.open}>打开远程目录</CButton>
      </div>
      <CTable data={orders} columns={manager.columns} pagination={false} />
      <CTableColumnManager
        ref={manager.managerRef}
        {...manager.managerProps}
        drawerTitle="远程列目录"
        placeholder="搜索列名"
      />
    </CSpace>
  );
}
