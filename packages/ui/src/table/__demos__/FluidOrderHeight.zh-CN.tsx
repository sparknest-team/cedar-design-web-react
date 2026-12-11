import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
const columns: TableColumnData[] = [
  {
    title: "Date",
    dataIndex: "date",
    fixed: "left",
    width: 150,
  },
  {
    title: "Name",
    dataIndex: "name",
    width: 120,
  },
  {
    title: "State",
    dataIndex: "state",
    width: 120,
  },
  {
    title: "City",
    dataIndex: "city",
    width: 120,
  },
  {
    title: "Address",
    dataIndex: "address",
    width: 600,
  },
  {
    title: "Zip",
    dataIndex: "zip",
    width: 120,
  },
  {
    title: "Operations",
    dataIndex: "operations",
    fixed: "right",
    minWidth: 120,
  },
];
function createRow(index: number) {
  return {
    key: String(index),
    date: `2016-05-${String(index).padStart(2, "0")}`,
    name: "Tom",
    state: "California",
    city: "Los Angeles",
    address: "No. 189, Grove St, Los Angeles",
    zip: "CA 90036",
    operations: "Remove",
  };
}

export default function FluidOrderHeight() {
  const [data, setData] = useState(() => [1, 2, 3].map(createRow));
  const onAddItem = () => setData(rows => [...rows, createRow(rows.length + 1)]);
  return (
    <>
      <p style={{ marginBottom: "8px" }}>
        <code>max-height</code> 场景下会强制 <code>table-layout: fixed</code>
        （与 Element
        一致）。内容少时表格收缩，超出后表体滚动；可点按钮增减行观察。{" "}
      </p>
      <CTable
        columns={columns}
        data={data}
        maxHeight={250}
        pagination={false}
      />
      <CButton style={{ marginTop: "12px", width: "100%" }} onClick={onAddItem}>
        Add Item
      </CButton>
    </>
  );
}
