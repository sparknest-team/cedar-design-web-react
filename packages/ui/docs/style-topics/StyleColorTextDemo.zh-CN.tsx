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
    class: "c-content-primary",
    properties: "var(--c-sys-color-content-primary)",
    description: "标题、主要正文及主图标",
  },
  {
    class: "c-content-secondary",
    properties: "var(--c-sys-color-content-secondary)",
    description: "次要正文、表单标签与辅助说明",
  },
  {
    class: "c-content-tertiary",
    properties: "var(--c-sys-color-content-tertiary)",
    description: "弱提示、时间戳与占位说明",
  },
  {
    class: "c-content-decorative",
    properties: "var(--c-sys-color-content-decorative)",
    description: "非阅读类装饰图形元素",
  },
  {
    class: "c-content-disabled",
    properties: "var(--c-sys-color-content-disabled)",
    description: "禁用态文字与图标",
  },
];

export default function StyleColorTextDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
