import Message from "@cedar-design/ui-react/message";
import type { TableColumnData } from "@cedar-design/ui-react/table";
import "@cedar-design/ui-react/style";
import "@cedar-design/ui-react/message/style";

interface LineHeightRow {
  class: string;
  properties: string;
  effective: string;
}

const columns: TableColumnData<LineHeightRow>[] = [
  {
    title: "Class",
    dataIndex: "class",
    render: ({ record }) => (
      <div
        style={{ cursor: "pointer" }}
        onClick={() => {
          navigator.clipboard
            ?.writeText(record.class)
            .then(() => Message.success("copy success"))
            .catch(() => Message.error("copy fail"));
        }}
      >
        {record.class}
      </div>
    ),
  },
  {
    title: "Properties/Effective CSS",
    dataIndex: "properties",
    render: ({ record }) => (
      <div>
        <div style={{ fontWeight: 500 }}>{record.properties}</div>
        <div className={record.class} style={{ marginTop: 5 }}>
          {record.effective}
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
