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
    title: "CSS 变量 / 实时效果",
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
    title: "说明",
    dataIndex: "description",
  },
];

const data: ColorRow[] = [
  {
    class: "c-surface-muted",
    properties: "var(--c-sys-color-surface-muted)",
    description: "最浅弱化填充底",
  },
  {
    class: "c-fill-subtle",
    properties: "var(--c-sys-color-fill-subtle)",
    description: "浅填充 / 轻悬停底色",
  },
  {
    class: "c-fill-default",
    properties: "var(--c-sys-color-fill-default)",
    description: "常规中性填充 / 轨道底槽",
  },
  {
    class: "c-fill-strong",
    properties: "var(--c-sys-color-fill-strong)",
    description: "强中性填充 / 占位头像底",
  },
];

export default function StyleColorFillDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
