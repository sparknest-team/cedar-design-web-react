import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
const columns: TableColumnData[] = [
  {
    title: "Name",
    dataIndex: "name",
    sortable: {
      sortDirections: ["ascend", "descend"],
    },
  },
  {
    title: "Salary",
    dataIndex: "salary",
    sortable: {
      sortDirections: ["ascend"],
    },
    filterable: {
      filters: [
        {
          text: "> 20000",
          value: "20000",
        },
        {
          text: "> 30000",
          value: "30000",
        },
      ],
      filter: (values, record) =>
        values.some((value) => Number(record.salary) > Number(value)),
      multiple: true,
    },
  },
  {
    title: "Address",
    dataIndex: "address",
    filterable: {
      filters: [
        {
          text: "London",
          value: "London",
        },
        {
          text: "Paris",
          value: "Paris",
        },
      ],
      filter: (values, row) =>
        values.some((value) => String(row.address).includes(value)),
    },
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
export default function FilterAndSortOrders() {
  const [alignLeft, setAlignLeft] = useState(false);
  return (
    <CSpace direction="column" size="lg" block>
      <CSpace>
        <CSwitch
          aria-label="Align filter icon left"
          value={alignLeft}
          onValueChange={(v) => setAlignLeft(v === true)}
        />
        <span>Filter icon align left: {String(alignLeft)}</span>
      </CSpace>
      <CTable
        columns={columns}
        data={data}
        filterIconAlignLeft={alignLeft}
        onChange={(data, extra, currentDataSource) =>
          console.log("change", data, extra, currentDataSource)
        }
      />
    </CSpace>
  );
}
