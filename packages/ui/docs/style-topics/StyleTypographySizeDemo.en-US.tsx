import Message from "@cedar-design/ui-react/message";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

interface FontSizeRow {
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

const dataSize: FontSizeRow[] = [
  {
    class: "font-size-body-1",
    properties: "font-size: var(--c-font-size-body-1);",
    effective: "font-size: 12px;",
  },
  {
    class: "font-size-body-2",
    properties: "font-size: var(--c-font-size-body-2);",
    effective: "font-size: 14px;",
  },
  {
    class: "font-size-subtitle-1",
    properties: "font-size: var(--c-font-size-subtitle-1);",
    effective: "font-size: 16px;",
  },
  {
    class: "font-size-subtitle-2",
    properties: "font-size: var(--c-font-size-subtitle-2);",
    effective: "font-size: 18px;",
  },
  {
    class: "font-size-heading-1",
    properties: "font-size: var(--c-font-size-heading-1);",
    effective: "font-size: 20px;",
  },
  {
    class: "font-size-heading-2",
    properties: "font-size: var(--c-font-size-heading-2);",
    effective: "font-size: 24px;",
  },
  {
    class: "font-size-heading-3",
    properties: "font-size: var(--c-font-size-heading-3);",
    effective: "font-size: 32px;",
  },
  {
    class: "font-size-heading-4",
    properties: "font-size: var(--c-font-size-heading-4);",
    effective: "font-size: 40px;",
  },
  {
    class: "font-size-display-1",
    properties: "font-size: var(--c-font-size-display-1);",
    effective: "font-size: 48px;",
  },
  {
    class: "font-size-display-2",
    properties: "font-size: var(--c-font-size-display-2);",
    effective: "font-size: 56px;",
  },
];

export default function StyleTypographySizeDemo() {
  return <CTable rowKey="class" columns={columns} data={dataSize} pagination={false} className="table-line-height-unset" />;
}
