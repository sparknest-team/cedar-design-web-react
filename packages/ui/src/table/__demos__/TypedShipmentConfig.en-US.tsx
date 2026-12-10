import { useState } from "react";
import { defineTableConfig } from "@cedar-design/ui-react/table";
interface User {
  id: string;
  name: string;
  age: number;
  profile: { city: string };
}
const initialRows: User[] = [
  { id: "alice", name: "Alice", age: 28, profile: { city: "Hangzhou" } },
  { id: "bob", name: "Bob", age: 16, profile: { city: "Ningbo" } },
];
export default function TypedShipmentConfig() {
  const [rows, setRows] = useState(initialRows);
  const config = defineTableConfig<User>({
    rowKey: "id",
    data: rows,
    pagination: false,
    columns: [
      {
        title: "Name",
        dataIndex: "name",
        render: ({ record }) => record.name.toUpperCase(),
      },
      { title: "City", dataIndex: "profile.city" },
      {
        title: "Age",
        dataIndex: "age",
        sortable: {
          sortDirections: ["ascend", "descend"],
          sorter: (a, b, { direction }) =>
            (a.age - b.age) * (direction === "descend" ? -1 : 1),
        },
        filterable: {
          filters: [{ text: "Adults only", value: "adult" }],
          filter: (values, record) =>
            !values.length || !values.includes("adult") || record.age >= 18,
        },
      },
    ],
  });
  return (
    <CSpace direction="column" block>
      <CButton
        disabled={rows.length >= 3}
        onClick={() =>
          setRows((current) =>
            current.length < 3
              ? [
                  ...current,
                  {
                    id: "carol",
                    name: "Carol",
                    age: 35,
                    profile: { city: "Shanghai" },
                  },
                ]
              : current,
          )
        }
      >
        Add row
      </CButton>
      <CTable {...config} />
      <p role="status">
        Business data: {rows.length} rows. Sort or filter by age.
      </p>
    </CSpace>
  );
}
