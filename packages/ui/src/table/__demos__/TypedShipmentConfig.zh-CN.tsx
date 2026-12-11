import { useState } from "react";
import { defineTableConfig } from "@cedar-design/ui-react/table";
interface User {
  id: string;
  name: string;
  age: number;
  profile: { city: string };
}
const initialRows: User[] = [
  { id: "alice", name: "Alice", age: 28, profile: { city: "杭州" } },
  { id: "bob", name: "Bob", age: 16, profile: { city: "宁波" } },
];
export default function TypedShipmentConfig() {
  const [rows, setRows] = useState(initialRows);
  const config = defineTableConfig<User>({
    rowKey: "id",
    data: rows,
    pagination: false,
    columns: [
      {
        title: "姓名",
        dataIndex: "name",
        render: ({ record }) => record.name.toUpperCase(),
      },
      { title: "城市", dataIndex: "profile.city" },
      {
        title: "年龄",
        dataIndex: "age",
        sortable: {
          sortDirections: ["ascend", "descend"],
          sorter: (a, b, { direction }) =>
            (a.age - b.age) * (direction === "descend" ? -1 : 1),
        },
        filterable: {
          filters: [{ text: "仅成年人", value: "adult" }],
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
                    profile: { city: "上海" },
                  },
                ]
              : current,
          )
        }
      >
        增加一行
      </CButton>
      <CTable {...config} />
      <p role="status">业务数据：{rows.length} 行；年龄列支持排序和筛选。</p>
    </CSpace>
  );
}
