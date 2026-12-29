import Message from "@cedar-design/ui-react/message";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

interface FontFamilyRow {
  class: string;
  properties: string;
  effective: string;
}

const columns: TableColumnData<FontFamilyRow>[] = [
  {
    title: "Class",
    dataIndex: "class",
    render: ({ record }) => (
      <div
        style={{ cursor: "pointer" }}
        onClick={() => {
          navigator.clipboard
            ?.writeText(record.class)
            .then(() => Message.success("copy success"))
            .catch(() => Message.error("copy fail"));
        }}
      >
        {record.class}
      </div>
    ),
  },
  {
    title: "Properties/Effective CSS",
    dataIndex: "properties",
    render: ({ record }) => (
      <div>
        <div style={{ fontWeight: 500 }}>{record.properties}</div>
        <div className={record.class} style={{ marginTop: 5 }}>
          {record.effective}
        </div>
      </div>
    ),
  },
];

const dataFamily: FontFamilyRow[] = [
  {
    class: "font-regular",
    properties: "font-family: var(--c-font-regular);",
    effective: "font-family: Auto;",
  },
  {
    class: "font-number",
    properties: "font-family: var(--c-font-number-bold);",
    effective: "font-family: Barlow-Bold;",
  },
  {
    class: "font-number-regular",
    properties: "font-family: var(--c-font-number-regular);",
    effective: "font-family: Barlow-Regular;",
  },
  {
    class: "font-number-bold",
    properties: "font-family: var(--c-font-number-bold);",
    effective: "font-family: Barlow-Bold;",
  },
];

export default function StyleTypographyFamilyDemo() {
  return <CTable rowKey="class" columns={columns} data={dataFamily} pagination={false} />;
}
