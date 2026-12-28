import type { TableColumnData } from "@cedar-design/ui-react/table";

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
    filterable: {
      filter: ([value], record) => String(record.name).includes(value ?? ""),
      icon: () => <CIconSearch />,
      renderContent: ({
        filterValue,
        setFilterValue,
        handleFilterConfirm,
        handleFilterReset,
      }) => (
        <div
          style={{
            padding: 20,
            background: "var(--c-sys-color-surface-overlay)",
            border: "1px solid var(--c-color-neutral-3)",
            borderRadius: "var(--c-border-radius-md)",
            boxShadow: "0 2px 5px rgb(0 0 0 / 10%)",
          }}
        >
          <CSpace direction="column">
            <CInput
              aria-label="Filter by name"
              value={filterValue[0] ?? ""}
              onValueChange={(value) => setFilterValue([value ?? ""])}
            />
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <CButton onClick={handleFilterConfirm}>Confirm</CButton>
              <CButton onClick={handleFilterReset}>Reset</CButton>
            </div>
          </CSpace>
        </div>
      ),
    },
  },
  {
    title: "Salary",
    dataIndex: "salary",
    sortable: { sortDirections: ["ascend"] },
  },
  { title: "Address", dataIndex: "address" },
  { title: "Email", dataIndex: "email" },
];
export default function OrderAmountFilter() {
  return (
    <CTable
      columns={columns}
      data={data}
      onChange={(data, extra, source) =>
        console.log("change", data, extra, source)
      }
    />
  );
}
