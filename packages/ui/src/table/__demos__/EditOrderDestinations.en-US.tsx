import { useState } from "react";
import type { TableColumnData } from "@cedar-design/ui-react/table";
const options: Record<string, string[]> = {
  Beijing: ["Haidian", "Chaoyang", "Changping"],
  Sichuan: ["Chengdu", "Mianyang", "Aba"],
  Guangdong: ["Guangzhou", "Shenzhen", "Shantou"],
};
interface AddressRow {
  key: string;
  name: string;
  salary: number;
  address: string;
  province?: string;
  city?: string;
  email: string;
}
const initialRows: AddressRow[] = [
  {
    key: "1",
    name: "Jane Doe",
    salary: 23000,
    address: "32 Park Road, London",
    province: "Beijing",
    city: "Haidian",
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
    province: "Sichuan",
    city: "Mianyang",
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
export default function EditOrderDestinations() {
  const [rows, setRows] = useState(initialRows);
  function columnsFor(byKey: boolean): TableColumnData[] {
    function update(
      key: unknown,
      index: number,
      patch: Partial<Pick<AddressRow, "name" | "province" | "city">>,
    ) {
      setRows((current) =>
        current.map((row, i) =>
          (byKey ? row.key === key : i === index) ? { ...row, ...patch } : row,
        ),
      );
    }
    return [
      {
        title: "Name",
        dataIndex: "name",
        render: ({ record, rowIndex }) => (
          <CInput
            aria-label={`Name ${record.key}`}
            value={String(record.name)}
            onValueChange={(value) =>
              update(record.key, rowIndex, { name: value ?? "" })
            }
          />
        ),
      },
      { title: "Salary", dataIndex: "salary" },
      { title: "Address", dataIndex: "address" },
      {
        title: "Province",
        dataIndex: "province",
        render: ({ record, rowIndex }) => (
          <CFormItem layout="vertical" hideLabel>
            <CSelect
              aria-label={`Province ${record.key}`}
              value={String(record.province ?? "")}
              options={Object.keys(options)}
              onValueChange={(value) =>
                update(record.key, rowIndex, {
                  province: String(value ?? ""),
                  city: "",
                })
              }
            />
          </CFormItem>
        ),
      },
      {
        title: "City",
        dataIndex: "city",
        render: ({ record, rowIndex }) => (
          <CFormItem layout="vertical" hideLabel>
            <CSelect
              aria-label={`City ${record.key}`}
              value={String(record.city ?? "")}
              options={options[String(record.province ?? "")] ?? []}
              onValueChange={(value) =>
                update(record.key, rowIndex, { city: String(value ?? "") })
              }
            />
          </CFormItem>
        ),
      },
      { title: "Email", dataIndex: "email" },
    ];
  }
  return (
    <>
      <CTable columns={columnsFor(false)} data={rows} />
      <CTable
        columns={columnsFor(true)}
        data={rows}
        style={{ marginTop: 20 }}
      />
    </>
  );
}
