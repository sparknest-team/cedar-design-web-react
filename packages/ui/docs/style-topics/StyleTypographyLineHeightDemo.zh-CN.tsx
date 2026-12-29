import Message from "@cedar-design/ui-react/message";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

interface LineHeightRow {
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

const dataLineHeight: LineHeightRow[] = [
  {
    class: "line-height-1",
    properties: "line-height: var(--c-line-height-default);",
    effective: "line-height: 1.5;",
  },
];

export default function StyleTypographyLineHeightDemo() {
  return <CTable rowKey="class" columns={columns} data={dataLineHeight} pagination={false} />;
}
