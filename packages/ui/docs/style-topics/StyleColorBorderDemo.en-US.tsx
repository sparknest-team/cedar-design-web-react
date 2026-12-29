import Message from "@cedar-design/ui-react/message";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

interface ColorRow {
  class: string;
  properties: string;
  description: string;
}

function copyText(value: string) {
  navigator.clipboard
    ?.writeText(value)
    .then(() => Message.success("Copied: " + value))
    .catch(() => Message.error("Copy failed"));
}

const columns: TableColumnData[] = [
  {
    title: "Class",
    dataIndex: "class",
    render: ({ record }) => (
      <code style={{ cursor: "pointer" }} onClick={() => copyText(String(record.class))}>
        {String(record.class)}
      </code>
    ),
  },
  {
    title: "CSS Variable / Live Preview",
    dataIndex: "properties",
    render: ({ record }) => (
      <div style={{ cursor: "pointer" }} onClick={() => copyText(String(record.properties))}>
        <div
          className={String(record.class)}
          style={{
            display: "inline-flex",
            alignItems: "center",
            padding: "4px 10px",
            borderRadius: 4,
            marginTop: 4,
            fontSize: 12,
            borderWidth: 2,
            borderStyle: "solid",
          }}
        >
          {String(record.properties)}
        </div>
      </div>
    ),
  },
  {
    title: "Description",
    dataIndex: "description",
  },
];

const data: ColorRow[] = [
  {
    class: "c-border-subtle",
    properties: "var(--c-sys-color-border-subtle)",
    description: "Subtle dividers and popup hairlines",
  },
  {
    class: "c-border-default",
    properties: "var(--c-sys-color-border-default)",
    description: "Default control and card borders",
  },
  {
    class: "c-border-emphasis",
    properties: "var(--c-sys-color-border-emphasis)",
    description: "Hovered or emphasized borders",
  },
  {
    class: "c-border-strong",
    properties: "var(--c-sys-color-border-strong)",
    description: "High-contrast strong borders",
  },
];

export default function StyleColorBorderDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
