import type { TableColumnData } from "@cedar-design/ui-react/table";
const columns: TableColumnData[] = [
  { title: "Name", dataIndex: "name" },
  { title: "Address", dataIndex: "address" },
];
export default function EmptyOrders() {
  return (
    <CTable
      columns={columns}
      data={[]}
      pagination={false}
      empty={"暂无记录，请调整筛选条件后重试。"}
    />
  );
}
