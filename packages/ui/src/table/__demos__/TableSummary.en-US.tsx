import type { TableColumnData } from "@cedar-design/ui-react/table";
const columns: TableColumnData[] = [
  {
    title: "Name",
    dataIndex: "name",
    fixed: "left",
    width: 140,
  },
  {
    title: "Salary",
    dataIndex: "salary",
    minWidth: 200,
    summaryCellStyle: (record) => {
      if (Number(record.salary) > 100000) {
        return {
          backgroundColor: "var(--c-brand-6)",
          color: "var(--c-color-white)",
        };
      }
      return {};
    },
  },
  {
    title: "Data1",
    dataIndex: "data1",
    minWidth: 300,
  },
  {
    title: "Data2",
    dataIndex: "data2",
    minWidth: 300,
  },
];
const data = [
  {
    key: "1",
    name: "Jane Doe",
    salary: 23000,
    data1: 10,
    data2: 8,
    expand: "Expand Content",
  },
  {
    key: "2",
    name: "Alisa Ross",
    salary: 25000,
    data1: 9,
    data2: -12,
  },
  {
    key: "3",
    name: "Kevin Sandra",
    salary: 22000,
    data1: 15,
    data2: -2,
  },
  {
    key: "4",
    name: "Ed Hellen",
    salary: 17000,
    data1: 2,
    data2: 3,
  },
  {
    key: "5",
    name: "William Smith",
    salary: 27000,
    data1: 11,
    data2: 0,
  },
];
export default function TableSummary() {
  return (
    <>
      <CTable
        columns={columns}
        data={data}
        summary
        summarySpanMethod={({ rowIndex, columnIndex }) =>
          rowIndex === 0 && columnIndex === 1 ? { colspan: 2 } : undefined
        }
      />
      <CTable
        columns={columns}
        data={data}
        height={200}
        expandable={{ title: "Expand", width: 80 }}
        summary={({ data: rows }) => {
          const sum = (field: string) =>
            rows.reduce((total, row) => total + Number(row[field]), 0);
          const salary = sum("salary"),
            data1 = sum("data1"),
            data2 = sum("data2");
          return [
            {
              name: "Avg",
              salary: salary / rows.length,
              data1: data1 / rows.length,
              data2: data2 / rows.length,
            },
            { name: "Sum", salary, data1, data2 },
          ];
        }}
        renderSummaryCell={({ column, record }) => {
          const field = column.dataIndex ?? "";
          const value = record[field];
          const color = ["data1", "data2"].includes(field)
            ? Number(value) > 0
              ? "red"
              : "green"
            : undefined;
          return <div style={{ color }}>{String(value ?? "")}</div>;
        }}
      />
    </>
  );
}
