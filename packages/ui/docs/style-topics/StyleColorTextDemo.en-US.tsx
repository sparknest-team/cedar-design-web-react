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
    class: "c-content-primary",
    properties: "var(--c-sys-color-content-primary)",
    description: "Headings, primary body text, and icons",
  },
  {
    class: "c-content-secondary",
    properties: "var(--c-sys-color-content-secondary)",
    description: "Secondary text, labels, and descriptions",
  },
  {
    class: "c-content-tertiary",
    properties: "var(--c-sys-color-content-tertiary)",
    description: "Muted captions, timestamps, and placeholders",
  },
  {
    class: "c-content-decorative",
    properties: "var(--c-sys-color-content-decorative)",
    description: "Decorative non-reading elements",
  },
  {
    class: "c-content-disabled",
    properties: "var(--c-sys-color-content-disabled)",
    description: "Disabled text and icons",
  },
];

export default function StyleColorTextDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
