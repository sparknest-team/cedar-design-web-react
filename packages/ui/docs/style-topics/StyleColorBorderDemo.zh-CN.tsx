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
    title: "说明",
    dataIndex: "description",
  },
];

const data: ColorRow[] = [
  {
    class: "c-border-subtle",
    properties: "var(--c-sys-color-border-subtle)",
    description: "弱分割线与浮层轻描边",
  },
  {
    class: "c-border-default",
    properties: "var(--c-sys-color-border-default)",
    description: "常规控件与卡片边框",
  },
  {
    class: "c-border-emphasis",
    properties: "var(--c-sys-color-border-emphasis)",
    description: "悬停或中等强调边框",
  },
  {
    class: "c-border-strong",
    properties: "var(--c-sys-color-border-strong)",
    description: "强对比强调边框",
  },
];

export default function StyleColorBorderDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
