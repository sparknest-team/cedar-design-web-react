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
          aria-label="虚拟滚动条"
          value={scrollbar}
          onValueChange={(value) => setScrollbar(value === true)}
        />{" "}
        虚拟滚动条
      </div>
      <p style={{ marginBottom: 8 }}>
        固定高度 <code>height</code>：表头固定，表体纵向滚动。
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
        百分比高度：外层定高，表格 <code>height="100%"</code> 填满。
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
