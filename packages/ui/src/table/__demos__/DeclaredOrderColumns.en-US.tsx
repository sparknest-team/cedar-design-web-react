import type { TableColumnData, TableData } from "@cedar-design/ui-react/table";
import { Dialog } from "@cedar-design/ui-react/dialog";

const data = [
  {
    key: "1",
    name: "Jane Doe",
    first: "Jane",
    last: "Doe",
    salary: 23000,
    address: "32 Park Road, London",
    email: "jane.doe@example.com",
  },
  {
    key: "2",
    name: "Alisa Ross",
    first: "Alisa",
    last: "Ross",
    salary: 25000,
    address: "35 Park Road, London",
    email: "alisa.ross@example.com",
  },
  {
    key: "3",
    name: "Kevin Sandra",
    first: "Kevin",
    last: "Sandra",
    salary: 22000,
    address: "31 Park Road, London",
    email: "kevin.sandra@example.com",
  },
  {
    key: "4",
    name: "Ed Hellen",
    first: "Ed",
    last: "Hellen",
    salary: 17000,
    address: "42 Park Road, London",
    email: "ed.hellen@example.com",
  },
  {
    key: "5",
    name: "William Smith",
    first: "William",
    last: "Smith",
    salary: 27000,
    address: "62 Park Road, London",
    email: "william.smith@example.com",
  },
];
const view = ({ record }: { record: TableData }) => (
  <CButton
    onClick={() => Dialog.info({ title: "Name", message: String(record.name) })}
  >
    view
  </CButton>
);
const columns: TableColumnData[] = [
  { title: "Name", dataIndex: "name" },
  { title: "Salary", dataIndex: "salary" },
  { title: "Address", dataIndex: "address" },
  { title: "Email", dataIndex: "email" },
  { title: "Optional", render: view },
];
export default function DeclaredOrderColumns() {
  return (
    <>
      <CTable columns={columns} data={data} />
      <CTable data={data} style={{ marginTop: 30 }}>
        <CTable.Column title="Name">
          <CTable.Column dataIndex="first" title="First Name" />
          <CTable.Column dataIndex="last" title="Last Name" />
        </CTable.Column>
        <CTable.Column dataIndex="salary" title="Salary" />
        <CTable.Column dataIndex="address" title="Address" />
        <CTable.Column dataIndex="email" title="Email" />
        <CTable.Column title="Optional" render={view} />
      </CTable>
    </>
  );
}
