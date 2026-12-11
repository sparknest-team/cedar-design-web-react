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
export default function MergeDeliveryZones() {
  return (
    <CSpace direction="column" size="lg" style={{ width: "100%" }}>
      <CTable
        columns={columns}
        data={data}
        spanMethod={({ rowIndex, columnIndex }) =>
          rowIndex === 1 && columnIndex === 1
            ? { rowspan: 2, colspan: 3 }
            : undefined
        }
      />
      <CTable
        columns={columns}
        data={data}
        bordered={{ wrapper: true, cell: true }}
        spanMethod={({ record, column }) =>
          record.name === "Alisa Ross" &&
          "dataIndex" in column &&
          column.dataIndex === "salary"
            ? { rowspan: 2 }
            : undefined
        }
      />
      <CTable
        columns={columns}
        data={data}
        bordered={{ wrapper: true, cell: true }}
        rowSelection={{ type: "checkbox" }}
        spanAll
        spanMethod={({ rowIndex, columnIndex }) => {
          if (rowIndex !== 1) return;
          if (columnIndex === 0) return { rowspan: 2 };
          if (columnIndex === 2) return { rowspan: 2, colspan: 3 };
        }}
      />
    </CSpace>
  );
}
