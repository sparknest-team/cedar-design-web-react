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
const data = Array.from({ length: 40 }, (_, index) => ({
  key: String(index + 1),
  name: `User ${index + 1}`,
  salary: 17000 + index * 500,
  address: `${30 + (index % 20)} Park Road, London`,
  email: `user.${index + 1}@example.com`,
}));
export default function StickyOrderHeader() {
  return (
    <>
      <p
        style={{
          marginBottom: "8px",
          color: "var(--c-sys-color-content-tertiary)",
          fontSize: "13px",
        }}
      >
        <code>stickyHeader</code> sticks relative to the page or outer scroll
        container. A number specifies the top offset, such as navigation height{" "}
        <code>60</code> → <code>top: 60px</code>. Scroll the documentation page
        to see the effect.
      </p>
      <CTable
        columns={columns}
        data={data}
        stickyHeader={60}
        pagination={false}
      />
    </>
  );
}
