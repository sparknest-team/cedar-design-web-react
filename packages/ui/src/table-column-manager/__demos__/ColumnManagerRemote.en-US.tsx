import { useTableColumnManager } from "@cedar-design/ui-react/table-column-manager";

const columns = [
  { dataIndex: "id", title: "Order number", manager: { required: true } },
];
const catalog = [
  { dataIndex: "weight", title: "Weight" },
  { dataIndex: "warehouse", title: "Warehouse" },
  { dataIndex: "arrival", title: "Arrival date" },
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
  { key: "R42", id: "R42", weight: "18 kg", warehouse: "East hub", arrival: "2026-12-08" },
];

export default function ColumnManagerRemote() {
  const manager = useTableColumnManager({ defaultColumns: columns, columnSource });

  return (
    <CSpace direction="column" size={12}>
      <div>
        <CButton onClick={manager.open}>Open remote catalog</CButton>
      </div>
      <CTable data={orders} columns={manager.columns} pagination={false} />
      <CTableColumnManager
        ref={manager.managerRef}
        {...manager.managerProps}
        drawerTitle="Remote column catalog"
        placeholder="Search column names"
      />
    </CSpace>
  );
}
