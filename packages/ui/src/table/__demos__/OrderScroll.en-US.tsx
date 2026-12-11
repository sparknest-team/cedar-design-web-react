import { useState } from "react";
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
const data = Array.from({ length: 8 }, (_, index) => ({
  key: String(index + 1),
  name: `User ${index + 1}`,
  salary: 17000 + index * 1000,
  address: `${30 + index} Park Road, London`,
  email: `user.${index + 1}@example.com`,
}));
export default function OrderScroll() {
  const [scrollbar, setScrollbar] = useState(true);
  return (
    <>
      <div style={{ marginBottom: 16 }}>
        <CSwitch
          aria-label="Virtual scrollbar"
          value={scrollbar}
          onValueChange={(value) => setScrollbar(value === true)}
        />{" "}
        Virtual Scrollbar
      </div>
      <p style={{ marginBottom: 8 }}>
        Fixed height <code>height</code>: Fixed header with vertically scrolling
        rows.
      </p>
      <CTable
        columns={columns}
        data={data}
        height={200}
        pagination={false}
        scrollbar={scrollbar}
      />
      <br />
      <p style={{ marginBottom: 8 }}>
        Percentage height: set a height on the parent. The table{" "}
        <code>height="100%"</code> Fill available space.
      </p>
      <div style={{ height: 220 }}>
        <CTable
          columns={columns}
          data={data}
          height="100%"
          pagination={false}
          scrollbar={scrollbar}
        />
      </div>
    </>
  );
}
