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
      empty={"No records. Adjust your filters and try again."}
    />
  );
}
