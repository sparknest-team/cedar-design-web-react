import type { TableColumnData } from "@cedar-design/ui-react/table";
import { useState } from "react";

const data = [
  {
    key: "1",
    name: "Jane Doe",
    salary: 23000,
    address: "32 Park Road, London",
    email: "jane.doe@example.com",
  },
  {
    key: "2",
    name: "Alisa Ross",
    salary: 25000,
    address: "35 Park Road, London",
    email: "alisa.ross@example.com",
  },
  {
    key: "3",
    name: "Kevin Sandra",
    salary: 22000,
    address: "31 Park Road, London",
    email: "kevin.sandra@example.com",
  },
  {
    key: "4",
    name: "Ed Hellen",
    salary: 17000,
    address: "42 Park Road, London",
    email: "ed.hellen@example.com",
  },
  {
    key: "5",
    name: "William Smith",
    salary: 27000,
    address: "62 Park Road, London",
    email: "william.smith@example.com",
  },
];
const columns: TableColumnData[] = [
  {
    title: "Name",
    dataIndex: "name",
  },
  {
    title: "Salary",
    dataIndex: "salary",
  },
  {
    title: "Address",
    dataIndex: "address",
  },
  {
    title: "Email",
    dataIndex: "email",
  },
];
export default function CustomTableElements() {
  const [count, setCount] = useState(0);
  return (
    <>
      <CTable
        data={data}
        columns={columns}
        rowClass="common-row"
        renderRow={({ props }) => (
          <tr
            {...props}
            className={[props.className, "my-tr"].filter(Boolean).join(" ")}
            onContextMenu={(event) => {
              event.preventDefault();
              props.onContextMenu?.(event);
              setCount((n) => n + 1);
            }}
          />
        )}
        renderCellElement={({ props }) => (
          <td
            {...props}
            className={[props.className, "my-td"].filter(Boolean).join(" ")}
          />
        )}
      />
      <CTag>Row context menu callback: {count}</CTag>
    </>
  );
}
