import type { TableColumnData } from "@cedar-design/ui-react/table";
const columns: TableColumnData[] = [
  {
    title: "Name",
    dataIndex: "name",
    width: 140,
  },
  {
    title: "Salary",
    dataIndex: "salary",
    minWidth: 120,
  },
  {
    title: "Address",
    dataIndex: "address",
    minWidth: 200,
  },
  {
    title: "Email",
    dataIndex: "email",
    minWidth: 180,
  },
];
const data = Array.from({ length: 80 }, (_, index) => ({
  key: String(index + 1),
  name: `User ${index + 1}`,
  salary: 17000 + index * 500,
  address: `${30 + (index % 20)} Park Road, London`,
  email: `user.${index + 1}@example.com`,
}));
export default function StickyOrderPager() {
  return (
    <>
      <p
        style={{
          marginBottom: "8px",
          color: "var(--c-sys-color-content-tertiary)",
          fontSize: "13px",
        }}
      >
        <code>stickyPagination</code> sticks relative to the{" "}
        <strong>page or outer scroll container</strong>. Keep pagination visible
        below a long list; pass a number to set the bottom offset (px).
      </p>
      <CTable
        columns={columns}
        data={data}
        stickyPagination
        pagination={{ pageSize: 20 }}
      />
    </>
  );
}
