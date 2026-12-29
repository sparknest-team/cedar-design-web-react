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
    class: "c-surface-page",
    properties: "var(--c-sys-color-surface-page)",
    description: "Base page canvas background",
  },
  {
    class: "c-surface-default",
    properties: "var(--c-sys-color-surface-default)",
    description: "Cards, tables, and default containers",
  },
  {
    class: "c-surface-raised",
    properties: "var(--c-sys-color-surface-raised)",
    description: "Raised containers such as Dialog and Drawer",
  },
  {
    class: "c-surface-elevated",
    properties: "var(--c-sys-color-surface-elevated)",
    description: "Higher-elevation nested containers",
  },
  {
    class: "c-surface-overlay",
    properties: "var(--c-sys-color-surface-overlay)",
    description: "Floating dropdowns and popovers",
  },
  {
    class: "c-surface-muted",
    properties: "var(--c-sys-color-surface-muted)",
    description: "Muted sections and filled inputs",
  },
];

export default function StyleColorBackgroundDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
