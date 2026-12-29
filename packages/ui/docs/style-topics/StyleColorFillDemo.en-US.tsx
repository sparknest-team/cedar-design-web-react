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
            border: "1px solid var(--c-sys-color-border-subtle)",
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
    class: "c-surface-muted",
    properties: "var(--c-sys-color-surface-muted)",
    description: "Softest muted fill",
  },
  {
    class: "c-fill-subtle",
    properties: "var(--c-sys-color-fill-subtle)",
    description: "Subtle neutral fill / hover feedback",
  },
  {
    class: "c-fill-default",
    properties: "var(--c-sys-color-fill-default)",
    description: "Default neutral fill / tracks",
  },
  {
    class: "c-fill-strong",
    properties: "var(--c-sys-color-fill-strong)",
    description: "Strong neutral fill / avatar placeholders",
  },
];

export default function StyleColorFillDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
