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
    class: "c-surface-page",
    properties: "var(--c-sys-color-surface-page)",
    description: "页面底层画布背景",
  },
  {
    class: "c-surface-default",
    properties: "var(--c-sys-color-surface-default)",
    description: "卡片、表格与常规容器底色",
  },
  {
    class: "c-surface-raised",
    properties: "var(--c-sys-color-surface-raised)",
    description: "Dialog、Drawer 等抬升容器底色",
  },
  {
    class: "c-surface-elevated",
    properties: "var(--c-sys-color-surface-elevated)",
    description: "更高层级嵌套容器底色",
  },
  {
    class: "c-surface-overlay",
    properties: "var(--c-sys-color-surface-overlay)",
    description: "下拉菜单、Popover 浮层底色",
  },
  {
    class: "c-surface-muted",
    properties: "var(--c-sys-color-surface-muted)",
    description: "弱化区块与 filled 控件浅底",
  },
];

export default function StyleColorBackgroundDemo() {
  return <CTable rowKey="class" columns={columns} data={data} pagination={false} />;
}
