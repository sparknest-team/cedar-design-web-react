import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";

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
const data = [
  {
    key: "1",
    name: "Jane Doe",
    salary: 23000,
    address: "32 Park Road, London",
    email: "jane.doe@example.com",
    children: [
      {
        key: "2",
        name: "Alisa Ross",
        salary: 25000,
        address: "35 Park Road, London",
        email: "alisa.ross@example.com",
        children: [
          {
            key: "3",
            name: "Ed Hellen",
            salary: 17000,
            address: "42 Park Road, London",
            email: "ed.hellen@example.com",
          },
          {
            key: "4",
            name: "William Smith",
            salary: 27000,
            address: "62 Park Road, London",
            email: "william.smith@example.com",
          },
        ],
      },
      {
        key: "5",
        name: "Alisa Ross",
        salary: 25000,
        address: "35 Park Road, London",
        email: "alisa.ross@example.com",
      },
    ],
  },
  {
    key: "6",
    name: "Alisa Ross",
    salary: 25000,
    address: "35 Park Road, London",
    email: "alisa.ross@example.com",
  },
  {
    key: "7",
    name: "Kevin Sandra",
    salary: 22000,
    address: "31 Park Road, London",
    email: "kevin.sandra@example.com",
  },
  {
    key: "8",
    name: "Ed Hellen",
    salary: 17000,
    address: "42 Park Road, London",
    email: "ed.hellen@example.com",
  },
  {
    key: "9",
    name: "William Smith",
    salary: 27000,
    address: "62 Park Road, London",
    email: "william.smith@example.com",
    children: [],
  },
];
export default function DeliveryTree() {
  const [strict, setStrict] = useState(true);
  const [expanded, setExpanded] = useState<(string | number)[]>([]);
  return (
    <>
      <CSpace>
        <span>checkStrictly:</span>
        <CSwitch
          aria-label="Select tree nodes independently"
          value={strict}
          onValueChange={(value) => setStrict(value === true)}
        />
      </CSpace>
      <CTable
        columns={columns}
        data={data}
        expandedKeys={expanded}
        onExpandedKeysChange={setExpanded}
        showEmptyTree
        rowSelection={{
          type: "checkbox",
          showCheckedAll: true,
          checkStrictly: strict,
        }}
        style={{ marginTop: 20 }}
      />
    </>
  );
}
