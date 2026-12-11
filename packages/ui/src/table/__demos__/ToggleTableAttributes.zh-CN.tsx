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
const initial = {
  border: true,
  hover: true,
  stripe: false,
  checkbox: true,
  checkAll: true,
  loading: false,
  tableHeader: true,
  noData: false,
};
const fields = [
  ["border", "Border"],
  ["hover", "Hover"],
  ["stripe", "stripe"],
  ["checkbox", "checkbox"],
  ["checkAll", "checkAll"],
  ["loading", "loading"],
  ["tableHeader", "tableHeader"],
  ["noData", "noData"],
] as const;
export default function ToggleTableAttributes() {
  const [config, setConfig] = useState(initial);
  return (
    <>
      <CForm layout="inline" model={config}>
        {fields.map(([field, label]) => (
          <CForm.Item key={field} label={label} field={field}>
            <CSwitch
              aria-label={label}
              value={config[field]}
              onValueChange={(value) =>
                setConfig((current) => ({
                  ...current,
                  [field]: value === true,
                }))
              }
            />
          </CForm.Item>
        ))}
      </CForm>
      <CTable
        columns={columns}
        data={config.noData ? [] : data}
        bordered={config.border}
        hoverable={config.hover}
        stripe={config.stripe}
        loading={config.loading}
        showHeader={config.tableHeader}
        rowSelection={
          config.checkbox
            ? { type: "checkbox", showCheckedAll: config.checkAll }
            : undefined
        }
      />
    </>
  );
}
