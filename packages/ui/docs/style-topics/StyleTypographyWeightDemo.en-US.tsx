import Message from "@cedar-design/ui-react/message";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

interface FontWeightRow {
  class: string;
  properties: string;
  effective: string;
}

const columns: TableColumnData[] = [
  {
    title: "Class",
    dataIndex: "class",
    render: ({ record }) => (
      <div
        style={{ cursor: "pointer" }}
        onClick={() => {
          navigator.clipboard
            ?.writeText(String(record.class))
            .then(() => Message.success("copy success"))
            .catch(() => Message.error("copy fail"));
        }}
      >
        {String(record.class)}
      </div>
    ),
  },
  {
    title: "Properties/Effective CSS",
    dataIndex: "properties",
    render: ({ record }) => (
      <div>
        <div style={{ fontWeight: 500 }}>{String(record.properties)}</div>
        <div className={String(record.class)} style={{ marginTop: 5 }}>
          {String(record.effective)}
        </div>
      </div>
    ),
  },
];

const dataWeight: FontWeightRow[] = [
  {
    class: "font-weight-thin",
    properties: "font-weight: var(--c-font-weight-thin);",
    effective: "font-weight: 100;",
  },
  {
    class: "font-weight-x-light",
    properties: "font-weight: var(--c-font-weight-x-light);",
    effective: "font-weight: 200;",
  },
  {
    class: "font-weight-light",
    properties: "font-weight: var(--c-font-weight-light);",
    effective: "font-weight: 300;",
  },
  {
    class: "font-weight-regular",
    properties: "font-weight: var(--c-font-weight-regular);",
    effective: "font-weight: 400;",
  },
  {
    class: "font-weight-medium",
    properties: "font-weight: var(--c-font-weight-medium);",
    effective: "font-weight: 500;",
  },
  {
    class: "font-weight-semibold",
    properties: "font-weight: var(--c-font-weight-semibold);",
    effective: "font-weight: 600;",
  },
  {
    class: "font-weight-bold",
    properties: "font-weight: var(--c-font-weight-bold);",
    effective: "font-weight: 700;",
  },
  {
    class: "font-weight-x-bold",
    properties: "font-weight: var(--c-font-weight-x-bold);",
    effective: "font-weight: 800;",
  },
  {
    class: "font-weight-xx-bold",
    properties: "font-weight: var(--c-font-weight-xx-bold);",
    effective: "font-weight: 900;",
  },
];

export default function StyleTypographyWeightDemo() {
  return <CTable rowKey="class" columns={columns} data={dataWeight} pagination={false} />;
}
